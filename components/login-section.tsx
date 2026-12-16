"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function LoginSection() {
  const router = useRouter();
  const [socialMessage, setSocialMessage] = useState("");

  return (
    <section className="bg-[#000c2a] py-16">
      <div className="mx-auto max-w-5xl px-6">
        <div className="overflow-hidden rounded-lg bg-white shadow-xl md:flex">
          <div className="flex w-full items-center justify-center bg-[#f4f8fc] p-8 md:w-1/2">
            <Image
              src="/images/authenticate-skills.png"
              alt="SkillKwiz skill assessment services"
              width={720}
              height={720}
              sizes="(max-width: 768px) 100vw, 50vw"
              className="h-auto w-full max-w-md object-contain"
            />
          </div>

          <div className="flex w-full items-center bg-[#00418d] p-8 md:w-1/2">
            <div className="w-full">
              <h2 className="mb-6 text-xl font-bold text-white">
                Sign in to SkillKwiz
              </h2>

              <form
                className="space-y-4"
                onSubmit={(event) => {
                  event.preventDefault();
                  router.push("/services");
                }}
              >
                <label htmlFor="login-email" className="sr-only">
                  Email
                </label>
                <input
                  id="login-email"
                  type="email"
                  placeholder="Email"
                  autoComplete="email"
                  className="w-full rounded-md bg-gray-200 p-3 text-gray-800 outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                <label htmlFor="login-password" className="sr-only">
                  Password
                </label>
                <input
                  id="login-password"
                  type="password"
                  placeholder="Password"
                  autoComplete="current-password"
                  className="w-full rounded-md bg-gray-200 p-3 text-gray-800 outline-none focus:ring-2 focus:ring-[#00a8e8]"
                />

                <div className="flex items-center justify-between gap-4 text-sm">
                  <label className="flex items-center text-white">
                    <input type="checkbox" className="mr-2 h-4 w-4" />
                    Remember me
                  </label>
                  <Link
                    href="/services"
                    className="text-white underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
                  >
                    Forgot password?
                  </Link>
                </div>

                <button
                  type="submit"
                  className="w-full rounded-md bg-[#f73e5d] p-3 font-medium text-white transition-colors hover:bg-[#d92f4d] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
                >
                  Sign In
                </button>

                <p className="text-center text-sm text-white">
                  Don&apos;t have an account?{" "}
                  <Link
                    href="/services"
                    className="font-semibold text-[#f6c648] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
                  >
                    Sign Up
                  </Link>
                </p>

                <div className="text-center text-white">
                  <p className="mb-2">— Or Login with —</p>
                  <div className="flex justify-center gap-4">
                    <button
                      type="button"
                      aria-label="Continue with Google"
                      onClick={() =>
                        setSocialMessage(
                          "Google sign-in is not configured for this demo."
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-sm font-bold text-[#db4437] outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
                    >
                      G
                    </button>
                    <button
                      type="button"
                      aria-label="Continue with Apple"
                      onClick={() =>
                        setSocialMessage(
                          "Apple sign-in is not configured for this demo."
                        )
                      }
                      className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-lg font-bold text-black outline-none focus-visible:ring-2 focus-visible:ring-[#f6c648]"
                    >
                      A
                    </button>
                  </div>
                  {socialMessage && (
                    <p role="status" className="mt-3 text-sm text-[#f6c648]">
                      {socialMessage}
                    </p>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
