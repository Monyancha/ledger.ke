"use client"

import AuthHeader from '../auth-header'
import AuthImage from '../auth-image'

import React, {SyntheticEvent, useState} from 'react';
import {
    Button,
    Center,
    Flex,
    Paper,
    PasswordInput,
    rem,
    Text,
    TextInput, TextProps,
    Title, useMantineTheme
} from "@mantine/core";
import Head from "next/head";
import Link from "next/link";
import {useMediaQuery} from "@mantine/hooks";
import {useRouter} from "next/navigation";
import { showNotification } from '@mantine/notifications';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function SignUp() {

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const submit = async (e) => {
      e.preventDefault();
  
      const fields = [
          { name: "Name", value: name },
          { name: "Email", value: email },
          { name: "Phone", value: phone },
      ];
  
      // Validation for required fields
      for (const field of fields) {
          if (!field.value) {
              showNotification({
                  title: "Error",
                  message: `${field.name} is required!`,
                  color: "red",
              });
              return;
          }
      }
  
      if (password !== confirmPassword) {
          showNotification({
              title: "Error",
              message: "Passwords do not match!",
              color: "red",
          });
          return;
      }
  
      setIsSubmitting(true);
  
      try {
          const response = await fetch(`${API_URL}/register`, {
              method: 'POST',
              headers: {
                  'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                  name,
                  email,
                  phone,
                  password,
              }),
          });
  
          const data = await response.json();
  
          if (response.ok) {
              // Registration successful
              showNotification({
                  title: "Success",
                  message: "Registration Successful",
                  color: "green",
              });
  
              await router.push('/signin');
          } else {
              // Registration failed
              showNotification({
                  title: "Error",
                  message: data?.message || "An error occurred during registration.",
                  color: "red",
              });
          }
      } catch (error) {
          // Handle network or other unexpected errors
          showNotification({
              title: "Error",
              message: "An unexpected error occurred. Please try again later.",
              color: "red",
          });
  
          console.error('Error during registration:', error);
      } finally {
          setIsSubmitting(false);
      }
  };
  



  return (
    <main className="bg-white dark:bg-gray-900">

      <div className="relative md:flex">

        {/* Content */}
        <div className="md:w-1/2">
          <div className="min-h-[100dvh] h-full flex flex-col after:flex-1">

             {/*<div className="max-w-sm mx-auto mt-10 px-4 py-8">*/}
             {/*   <Logo />*/}
             {/*   </div>*/}

            <div className="max-w-sm mx-auto w-full px-4 py-8">
              <h1 className="text-3xl text-gray-800 dark:text-gray-100 font-bold mb-6">Sign Up</h1>
              {/* Form */}
              <form>
                <div className="space-y-4">
                  
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="name">Full Name <span className="text-red-500">*</span></label>
                    <input onChange={e => setName(e.target.value)}  id="name" className="form-input w-full" type="text" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="email">Email Address <span className="text-red-500">*</span></label>
                    <input onChange={e => setEmail(e.target.value)} id="email" className="form-input w-full" type="email" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="name">Phone Number <span className="text-red-500">*</span></label>
                    <input id="phone" onChange={e => setPhone(e.target.value)} className="form-input w-full" type="text" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="password">Password <span className="text-red-500">*</span></label>
                    <input  onChange={e => setPassword(e.target.value)} id="password" className="form-input w-full" type="password" autoComplete="on" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1" htmlFor="password">Confirm Password <span className="text-red-500">*</span></label>
                    <input id="password" onChange={e => setConfirmPassword(e.target.value)} className="form-input w-full" type="password" autoComplete="on" />
                  </div>
                </div>
                <div className="flex items-center justify-between mt-6">
                  <div className="mr-1">
                    <label className="flex items-center">
                      <input type="checkbox" className="form-checkbox" />
                      <span className="text-sm ml-2">Agree to terms & conditions</span>
                    </label>
                  </div>

                  <Button className="hover:bg-orange-600 dark:bg-orange-100 dark:text-white dark:hover:bg-white" radius="md"  color=' #e4522e' onClick={submit} loading={isSubmitting}>
                      Sign Up
                  </Button>

                </div>
              </form>
              {/* Footer */}
              <div className="pt-5 mt-6 border-t border-gray-100 dark:border-gray-700/60">
                <div className="text-sm">
                  Have an account? <Link className="font-medium text-orange-500 hover:text-orange-600 dark:hover:text-orange-400" href="/signin">Sign In</Link>
                </div>
              </div>
            </div>

          </div>
        </div>

        <AuthImage />

      </div>

    </main>
  )
}
