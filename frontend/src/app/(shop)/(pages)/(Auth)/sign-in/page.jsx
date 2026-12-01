"use client";
import InputComponent from "@/app/Component/InputComponent";
import { setCredentials } from "@/app/features/authStore/authServices";
import { useLoginApiMutation, useLazyGetMeQuery } from "@/app/features/baseAPi";
import { ChevronLeft, UserPlus2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { BsGithub, BsGoogle } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import Notify from "@/app/Component/alert";

const Page = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    mode: "onChange",
  });

  const [login, { isLoading, error }] = useLoginApiMutation();

  const [triggerGetMe, { isLoading: isProfileLoading }] = useLazyGetMeQuery();

  const { user, isAuthenticated } = useSelector((state) => state.auth);

  const onSubmit = async (formData) => {
    try {
      const res = await login({
        email: formData.email,
        password: formData.password,
      }).unwrap();

      const loggedInUser = res?.user || res?.data || res;
      if (loggedInUser) {
        dispatch(setCredentials({ user: loggedInUser }));
      }

      Notify("Welcome back!", "success");
      router.replace("/");
    } catch (err) {
      Notify(err?.data?.message || "Invalid email or password", "error");
    }
  };


  return (
    <main>
      <section className="grid md:grid-cols-2  min-h-[calc(100vh-5rem)] border-b border-gray-400">
        {/* Login page left side bg  */}
        <div className="bg-pink-700 hidden relative md:block py-10">
          {/* back btn */}
          <Link href="/" className="flex items-center group/back px-5 text-4xl">
            <ChevronLeft
              size={50}
              className="group-hover/back:-translate-x-2 transition-transform duration-300 ease-in-out"
            />{" "}
            <span className="font-bricolage font-semibold  text-gray-100">
              X wears
            </span>
          </Link>

          <div className="absolute xl:top-[calc(40vh-5rem)] z-55 w-100 px-3 py-5 rounded-e-2xl mx-4">
            <h2 className="text-white font-bold font-bricolage text-lg xl:text-6xl leading-relaxed text-wrap ">
              Make Your Oufit Look&apos;s{" "}
              <span className="text-black rounded-full bg-white px-2 py-1">
                Premium
              </span>
            </h2>
          </div>

          {/* svg and bg image overlay */}
          <div className="absolute bg-black/50 rounded-full  xl:bottom-[40%] translate-y-50 xl:left-[45%] w-100  h-100  mx-auto ">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 50 50">
              <path d="M 47.05 25.78 C 49.40 30.53 47.72 36.25 42.86 39.91 C 37.99 43.57 31.13 42.87 26.17 42.62 C 21.21 42.36 15.58 43.00 12.77 39.38 C 9.95 35.75 8.78 32.27 7.36 27.50 C 5.94 23.39 8.80 20.56 9.22 15.01 C 9.64 9.46 9.10 4.22 16.64 1.44 C 24.17 -1.34 32.55 3.31 37.94 8.05 C 43.33 12.79 44.70 21.02 47.05 25.78 Z"></path>
            </svg>
            {/* bg image */}
            <div className="absolute bottom-[18%] z-22 left[50%]">
              <div className="relative w-100 h-120">
                <Image
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  src={"/bg_img/login_img.png"}
                  alt="login_bg"
                  fill
                  className="object-fill"
                />
              </div>
            </div>
          </div>
        </div>

        {/* sign in form */}
        <div className="flex min-h-[calc(100vh-5rem)] flex-col px-6 py-12 lg:px-8">
          <div className="sm:mx-auto sm:w-full sm:max-w-md ">
            <h1 className="text-center font-bricolage text-3xl font-bold tracking-tight text-white">
              Sign In
            </h1>
          </div>

          {/* Create new account navigate link */}
          <div className="absolute top-[20%] right-5 p-2 bg-white border border-slate-100 rounded-full group flex gap-2 items-center transition-all duration-300 ease-in-out shadow-sm max-w-11 hover:max-w-75 overflow-hidden">
            {/* Icon wrapper  */}
            <Link href="/sign-up" className="shrink-0 p-1">
              <UserPlus2 className="w-5 h-5 fill-red-400 stroke-black" />
            </Link>

            {/* Text sliding container */}
            <div className="opacity-0 -translate-x-4 pointer-events-none group-hover:opacity-100 group-hover:translate-x-0 group-hover:pointer-events-auto transition-all duration-300 ease-out whitespace-nowrap ">
              <Link
                href="/sign-up"
                className="font-bricolage font-semibold text-sm pr-3 text-slate-700 hover:underline underline-offset-4"
              >
                Don&apos;t have an account?
              </Link>
            </div>
          </div>

          <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-md">
            <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
              {/* Username Input */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="username"
                  className="font-bricolage text-sm font-medium leading-6 text-white"
                >
                  Email
                </label>
                <InputComponent
                  register={register}
                  inputName={"email"}
                  type={"email"}
                  errors={errors}
                  placeholder={"Enter Your Email"}
                  style="w-full rounded-md border-0 bg-white/5 p-2.5 shadow-sm ring-1 ring-inset ring-white/10 outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-all text-black placeholder:text-gray-400"
                />
              </div>

              {/* Password Input */}
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="password"
                  className="font-bricolage text-sm font-medium leading-6 text-white"
                >
                  Password
                </label>
                <InputComponent
                  register={register}
                  inputName="password"
                  errors={errors}
                  placeholder={"Enter Your Password"}
                  style="w-full rounded-md border-0 bg-white/5 p-2.5 shadow-sm ring-1 ring-inset ring-white/10 outline-none focus:ring-2 focus:ring-inset focus:ring-white transition-all text-black placeholder:text-gray-400"
                  type="password"
                />
                <div className="flex justify-end h-5">
                  <span className="text-gray-400 text-sm font-caveat text-end cursor-pointer hover:border-b">
                    forgot password ?
                  </span>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={!isValid}
                className="w-full rounded cursor-pointer bg-pink-600 px-3 py-2.5 text-sm font-bricolage font-semibold text-white shadow-sm transition-all hover:bg-pink-700 focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-white disabled:bg-neutral-600 disabled:text-neutral-400 disabled:cursor-not-allowed"
              >
                {isLoading ? "Signing in..." : "Sign In"}
              </button>
              <div className="relative flex items-center py-5">
                {/* Left Line */}
                <div className="grow border-t border-slate-700"></div>

                {/* Centered Text */}
                <span className="mx-4 shrink font-bricolage text-sm text-slate-400">
                  Or sign in with
                </span>

                {/* Right Line */}
                <div className="grow border-t border-slate-700"></div>
              </div>

              <div className="flex justify-center gap-5">
                <button
                  type="button"
                  className="rounded-full text-black bg-white flex items-center justify-center p-2 group cursor-pointer hover:bg-gray-100"
                >
                  <BsGoogle className="group-hover:fill-pink-600" />
                </button>
                <button
                  type="button"
                  className="rounded-full text-black bg-white flex items-center justify-center p-2 group cursor-pointer hover:bg-gray-100"
                >
                  <BsGithub className="group-hover:fill-pink-600" />
                </button>
                <button
                  type="button"
                  className="rounded-full text-black bg-white flex items-center justify-center p-2 group cursor-pointer hover:bg-gray-100"
                >
                  <FaFacebook className="group-hover:fill-pink-600" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Page;
