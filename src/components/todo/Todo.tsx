import { memo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";

interface IFormData {
  name: string
  email: string
  address: string
  password: string
}

const schema = yup
  .object({
    name: yup.string().required("Ismingizni kiriting"),
    email: yup.string().email("To'g'ri email kiriting").required("Emailingizni kiriting"),
    address: yup.string().required("Manzilingizni kiriting"),
    password: yup.string().min(8).required("Parol kiritish majburiy")
  })
  .required();

const Todo = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
    mode: "onBlur"
  });

  const onSubmit = (data: IFormData) => {
    console.log(data);
  }


  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-[400px] bg-white p-5 shadow-lg rounded-lg">
        <h2 className="text-2xl font-bold uppercase">Register</h2>
        <form onSubmit={handleSubmit(onSubmit)} action="" className="mt-6">
          <div className="mb-3">
            <label htmlFor="id-name">
              <span className="text-sm inline-block mb-1 text-gray-500">
                Name
              </span>
              <input
                className={`border w-full h-10 indent-3 rounded-md focus:outline-2 focus:outline-blue-50 ${errors?.name
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 focus:border-blue-400'
                  }`}
                id="id-name"
                type="text"
                placeholder="name"
                {...register("name")}
              />
            </label>
            {
              errors?.name && <p className="text-red-500 text-sm">{errors?.name?.message}</p>
            }
          </div>
          <div className="mb-3">
            <label htmlFor="id-email">
              <span className="text-sm inline-block mb-1 text-gray-500">
                Email
              </span>
              <input
                className={`border w-full h-10 indent-3 rounded-md focus:outline-2 focus:outline-blue-50 ${errors?.email
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 focus:border-blue-400'
                  }`}
                id="id-email"
                type="text"
                placeholder="email"
                {...register("email")}
              />
            </label>
            {
              errors?.email && <p className="text-red-500 text-sm">{errors?.email?.message}</p>
            }
          </div>
          <div className="mb-3">
            <label htmlFor="id-address">
              <span className="text-sm inline-block mb-1 text-gray-500">
                Address
              </span>
              <input
                className={`border w-full h-10 indent-3 rounded-md focus:outline-2 focus:outline-blue-50 ${errors?.address
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 focus:border-blue-400'
                  }`}
                id="id-address"
                type="text"
                placeholder="address"
                {...register("address")}
              />
            </label>
            {
              errors?.address && <p className="text-red-500 text-sm">{errors?.address?.message}</p>
            }
          </div>
          <div className="mb-3">
            <label htmlFor="id-password">
              <span className="text-sm inline-block mb-1 text-gray-500">
                Password
              </span>
              <input
                className={`border w-full h-10 indent-3 rounded-md focus:outline-2 focus:outline-blue-50 ${errors?.password
                  ? 'border-red-500 focus:border-red-500'
                  : 'border-gray-200 focus:border-blue-400'
                  }`}
                id="id-password"
                type="text"
                placeholder="password"
                {...register("password")}
              />
            </label>
            {
              errors?.password && <p className="text-red-500 text-sm">{errors?.password?.message}</p>
            }
          </div>
          <div>
            <button className="w-full h-10 rounded-md bg-blue-500 text-white cursor-pointer disabled:opacity-60 disabled:cursor-progress">
              Submit
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default memo(Todo);
