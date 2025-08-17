import React from 'react';
import { useForm } from 'react-hook-form';
import type { SubmitHandler } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import { userApi } from '../api/api';
import { useAppDispatch } from '../lib/hooks';
import { addUser } from '../lib/features/userSlice';

const schema = yup.object({
  fullName: yup.string().required('To\'liq ism kiritish majburiy'),
  username: yup.string().required('Foydalanuvchi nomi kiritish majburiy'),
  email: yup.string().email('Noto\'g\'ri email format').required('Email kiritish majburiy'),
  phoneNumber: yup.number().required('Telefon raqami kiritish majburiy').positive('Telefon raqami musbat bo\'lishi kerak'),
  password: yup.string().min(6, 'Parol kamida 6 ta belgidan iborat bo\'lishi kerak').required('Parol kiritish majburiy'),
  confirmPassword: yup.string().oneOf([yup.ref('password')], 'Parollar mos kelmadi').required('Parolni tasdiqlash majburiy'),
  gender: yup.string().required('Jinsni tanlash majburiy'),
}).required();

type FormData = yup.InferType<typeof schema>;

const Register: React.FC = () => {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const queryClient = useQueryClient();

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    setValue,
    watch,
  } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: {
      gender: '',
    },
    mode: 'onBlur', 
  });

  const watchedGender = watch('gender');

  const createUserMutation = useMutation({
    mutationFn: userApi.createUser,
    onSuccess: (newUser) => {
      dispatch(addUser(newUser));
      queryClient.invalidateQueries({ queryKey: ['users'] });
      navigate('/');
    },
  });

  const handleGenderChange = (gender: string) => {
    setValue('gender', gender);
  };

  const onSubmit: SubmitHandler<FormData> = (data) => {
    const userData = {
      ...data,
      gender: [data.gender],
    };
    createUserMutation.mutate(userData);
  };

  const getInputBorderClasses = (fieldName: keyof FormData) => {
    const hasError = errors[fieldName];
    const isTouched = touchedFields[fieldName];
    
    if (hasError && isTouched) {
      return 'border-red-500 focus:border-red-500 focus:ring-red-500';
    }
    return 'border-gray-300 dark:border-gray-600 focus:border-gray-400 dark:focus:border-gray-500 focus:ring-0';
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-blue-100 to-purple-100 dark:from-gray-900 dark:to-gray-800 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
      <div className="max-w-md w-full space-y-8">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
              Ro'yxatdan o'tish
            </h2>
            <div className="w-16 h-1 bg-gray-900 dark:bg-white mx-auto"></div>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    To'liq ism
                  </label>
                  <input
                    {...register('fullName')}
                    type="text"
                    placeholder="Ismingizni kiriting"
                    className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400  focus:ring-offset-2 transition-all duration-200 ${getInputBorderClasses('fullName')}`}
                  />
                  {errors.fullName && touchedFields.fullName && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Email
                  </label>
                  <input
                    {...register('email')}
                    type="email"
                    placeholder="Emailingizni kiriting"
                    className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-offset-2 transition-all duration-200 ${getInputBorderClasses('email')}`}
                  />
                  {errors.email && touchedFields.email && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.email.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Parol
                  </label>
                  <input
                    {...register('password')}
                    type="password"
                    placeholder="Parolingizni kiriting"
                    className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400  focus:ring-offset-2 transition-all duration-200 ${getInputBorderClasses('password')}`}
                  />
                  {errors.password && touchedFields.password && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.password.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Foydalanuvchi nomi
                  </label>
                  <input
                    {...register('username')}
                    type="text"
                    placeholder="Foydalanuvchi nomini kiriting"
                    className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400  focus:ring-offset-2 transition-all duration-200 ${getInputBorderClasses('username')}`}
                  />
                  {errors.username && touchedFields.username && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.username.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Telefon raqami
                  </label>
                  <input
                    {...register('phoneNumber')}
                    type="number"
                    placeholder="Telefon raqamingizni kiriting"
                    className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-offset-2 transition-all duration-200 ${getInputBorderClasses('phoneNumber')}`}
                  />
                  {errors.phoneNumber && touchedFields.phoneNumber && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.phoneNumber.message}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Parolni tasdiqlash
                  </label>
                  <input
                    {...register('confirmPassword')}
                    type="password"
                    placeholder="Parolingizni qayta kiriting"
                    className={`w-full px-3 py-2 border rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:ring-offset-2 transition-all duration-200 ${getInputBorderClasses('confirmPassword')}`}
                  />
                  {errors.confirmPassword && touchedFields.confirmPassword && (
                    <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                      {errors.confirmPassword.message}
                    </p>
                  )}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
                Jins
              </label>
              <div className="space-y-2">
                {['Erkak', 'Ayol', 'Aytishni xohlamayman'].map((gender) => (
                  <label key={gender} className="flex items-center">
                    <input
                      type="radio"
                      name="gender"
                      value={gender}
                      checked={watchedGender === gender}
                      onChange={() => handleGenderChange(gender)}
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
                    />
                    <span className="ml-2 text-sm text-gray-700 dark:text-gray-300">
                      {gender}
                    </span>
                  </label>
                ))}
              </div>
              {errors.gender && touchedFields.gender && (
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  {errors.gender.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={createUserMutation.isPending}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white font-semibold py-3 px-4 rounded-lg hover:from-blue-600 hover:to-purple-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {createUserMutation.isPending ? 'Ro\'yxatdan o\'tish...' : 'Ro\'yxatdan o\'tish'}
            </button>

            {createUserMutation.error && (
              <div className="text-center">
                <p className="mt-1 text-sm text-red-600 dark:text-red-400">
                  Foydalanuvchi ro'yxatdan o'tkazishda xatolik yuz berdi. Iltimos, qaytadan urinib ko'ring.
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

export default Register;
