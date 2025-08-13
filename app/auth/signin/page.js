"use client"

import Link from 'next/link'

import React, {SyntheticEvent, useState, useEffect} from 'react';
import {
    Button, Center,
    Checkbox,
    Group,
    Paper,
    PasswordInput,
    rem,
    Text,
    TextInput, TextProps,
    Title, useMantineTheme,
} from "@mantine/core";
import Head from "next/head";
import {useMediaQuery} from "@mantine/hooks";
import {useRouter} from "next/navigation";
import { showNotification } from '@mantine/notifications';
//
import { signIn, useSession } from "next-auth/react";
import { getSafeCallbackUrl } from '@/lib/auth-utils';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function SignIn() {
  const { data: session, status } = useSession();
  const mobile_match = useMediaQuery('(max-width: 425px)');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Get callbackUrl from search params
  const [callbackUrl, setCallbackUrl] = useState(null);
  
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const url = params.get('callbackUrl');
      // Use the utility function to safely get callback URL
      if (url) {
        const safeUrl = getSafeCallbackUrl(url);
        setCallbackUrl(safeUrl !== '/' ? safeUrl : null);
      }
    }
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (status === 'authenticated' && session) {
      console.log("User already authenticated, redirecting...");
      // Use the safe callback URL or let middleware handle role-based redirect
      const targetUrl = callbackUrl || "/";
      window.location.href = targetUrl;
    }
  }, [status, session, callbackUrl]);


  async function submit(event) {
      event.preventDefault();

      // Prevent submission if already authenticated
      if (status === 'authenticated') {
        console.log("Already authenticated, redirecting...");
        window.location.href = callbackUrl || "/";
        return;
      }

      if(!email){
          showNotification({
              title: "Error",
              message: "Email is required!",
              color: "red",
          });
          return;
      }

      if(!password){
        showNotification({
            title: "Error",
            message: "Password is required!",
            color: "red",
        });
        return;
    }

      setIsSubmitting(true);
  
      // TODO: Add validation
      const result = await signIn("credentials", {
        redirect: false,
        email,
        password,
        callbackUrl: callbackUrl || undefined,
      });

      console.log("Login Result Data", result);
  
      setIsSubmitting(false);
  
      if (result.error) {
          // Check if 2FA is required
          if (result.error.startsWith('2FA_REQUIRED:')) {
              const errorParts = result.error.split(':');
              const tmpId = errorParts[1];
              const sessionId = errorParts[2];
              showNotification({
                  title: "2FA Required",
                  message: "Please enter your verification code",
                  color: "blue",
              });
              // Include callback URL in 2FA redirect
              const redirectUrl = `/auth/2fa?tmp_id=${tmpId}&session_id=${sessionId}&email=${encodeURIComponent(email)}${callbackUrl ? `&callbackUrl=${encodeURIComponent(callbackUrl)}` : ''}`;
              router.push(redirectUrl);
              return;
          }
          showNotification({
              title: "Error",
              message: result.error || "Invalid Credentials",
              color: "red",
          });
        console.log("An Error Occured", result.error);
      } else {
        showNotification({
              title: "Success",
              message: result?.message?.message || "Login Successful",
              color: "green",
        });
        
        // Redirect after successful login
        setTimeout(() => {
          const callbackUrl = new URLSearchParams(window.location.search).get('callbackUrl') || '/dashboard';
          
          // Redirect to callbackUrl if present, else let middleware handle it
          if (callbackUrl) {
            window.location.href = callbackUrl;
          } else {
            // Force a hard redirect to ensure middleware runs with fresh session
            window.location.href = "/";
          }
        }, 300);
      }
    }
  // Show loading if checking authentication status
  if (status === 'loading') {
    return (
      <div className="flex flex-col-reverse md:flex-row min-h-screen w-full">
        <div className="w-full md:w-1/2 relative overflow-hidden min-h-[600px] md:min-h-screen" style={{
          background: 'linear-gradient(to bottom, #9B4A95 0%, #FAA431 100%)'
        }}>
          <div className="absolute top-[5%] left-[5%] right-[5%] bottom-[5%] w-[90%] h-[90%] md:top-[8%] md:left-[13%] md:right-[4%] md:bottom-[8%] md:w-[72%] md:h-[82%]" style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
          }}>
            <div className="absolute top-[16%] left-[8%] text-white max-w-md pr-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">Loading...</h1>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 bg-white flex flex-col items-center justify-center py-10 md:py-0 px-4 md:px-0">
          <div className="w-full max-w-md text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#9B4A95] mx-auto mb-4"></div>
            <p className="text-gray-500">Checking authentication...</p>
          </div>
        </div>
      </div>
    );
  }

  // Don't render the form if already authenticated - let useEffect handle redirect
  if (status === 'authenticated') {
    return (
      <div className="flex flex-col-reverse md:flex-row min-h-screen w-full">
        <div className="w-full md:w-1/2 relative overflow-hidden min-h-[600px] md:min-h-screen" style={{
          background: 'linear-gradient(to bottom, #9B4A95 0%, #FAA431 100%)'
        }}>
          <div className="absolute top-[5%] left-[5%] right-[5%] bottom-[5%] w-[90%] h-[90%] md:top-[8%] md:left-[13%] md:right-[4%] md:bottom-[8%] md:w-[72%] md:h-[82%]" style={{
            backgroundColor: 'rgba(255, 255, 255, 0.1)',
            borderRadius: '16px',
            boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
          }}>
            <div className="absolute top-[16%] left-[8%] text-white max-w-md pr-4">
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">Redirecting...</h1>
            </div>
          </div>
        </div>
        <div className="w-full md:w-1/2 bg-white flex flex-col items-center justify-center py-10 md:py-0 px-4 md:px-0">
          <div className="w-full max-w-md text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#9B4A95] mx-auto mb-4"></div>
            <p className="text-gray-500">Redirecting to dashboard...</p>
          </div>
        </div>
      </div>
    );
  }
    
  return (

    <div className="flex flex-col-reverse md:flex-row min-h-screen w-full">
      {/* Left Side - Hero Section with gradient background and card overlay */}
      <div className="w-full md:w-1/2 relative overflow-hidden min-h-[600px] md:min-h-screen" style={{
        background: 'linear-gradient(to bottom, #9B4A95 0%, #FAA431 100%)'
      }}>
        {/* Card overlay - original dimensions on mobile, specific dimensions on desktop */}
        <div className="absolute top-[5%] left-[5%] right-[5%] bottom-[5%] w-[90%] h-[90%] md:top-[8%] md:left-[13%] md:right-[4%] md:bottom-[8%] md:w-[72%] md:h-[82%]" style={{
          backgroundColor: 'rgba(255, 255, 255, 0.1)',
          borderRadius: '16px',
          boxShadow: '0 4px 30px rgba(0, 0, 0, 0.1)'
        }}>
          {/* Thumbs up circle at top right - exact position */}
          <div className="absolute top-[8%] right-[8%] w-16 sm:w-20 h-16 sm:h-20 flex items-center justify-center rounded-full" style={{
            backgroundColor: 'rgba(255, 255, 255, 0.3)'
          }}>
            <span className="text-xl sm:text-2xl text-yellow-400">👍</span>
          </div>
          
          <div className="absolute top-[16%] left-[8%] text-white max-w-md pr-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl mb-2 font-bold leading-tight">👉 Ai Powered Accounting</h1>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg">
              Automate your finances and bookkeeping with intelligent, AI-driven tools.
            </p>
          </div>

          {/* Person with laptop image - well responsive on mobile */}
          <div className="absolute bottom-0 right-0 w-[100%] flex justify-end items-end">
            <img src="/images/person.png" alt="Person using laptop" className="w-auto h-auto max-h-[400px] sm:max-h-[450px] md:max-h-[500px] lg:max-h-[600px]" />
          </div>
          
          {/* Floating icons around the person - hidden on mobile */}
          {/* Money icon */}
          <div className="hidden md:flex absolute bottom-[35%] left-[18%] w-16 md:w-18 h-16 md:h-18 items-center justify-center rounded-full" style={{
            backgroundColor: 'rgba(255, 255, 255, 0.3)'
          }}>
            <span className="text-2xl text-yellow-400">💰</span>
          </div>
          {/* Computer icon */}
          <div className="hidden md:flex absolute bottom-[45%] left-[28%] w-16 md:w-18 h-16 md:h-18 items-center justify-center rounded-full" style={{
            backgroundColor: 'rgba(255, 255, 255, 0.3)'
          }}>
            <span className="text-2xl text-gray-700">💻</span>
          </div>
          {/* Thumbs up icon */}
          <div className="hidden md:flex absolute bottom-[22%] left-[22%] w-16 md:w-18 h-16 md:h-18 items-center justify-center rounded-full" style={{
            backgroundColor: 'rgba(255, 255, 255, 0.3)'
          }}>
            <span className="text-2xl text-yellow-400">👍</span>
          </div>
        </div>
      </div>
      
      {/* Right Side - Login Form */}
      <div className="w-full md:w-1/2 bg-white flex flex-col items-center justify-center py-10 md:py-0 px-4 md:px-0">
        {/* Logo - Centered exactly as in reference */}
        <div className="mb-8 md:mb-10 w-full flex justify-center">
          <img src="/images/logo.png" alt="Ledger.ke Logo" className="h-14 sm:h-16 md:h-20" />
        </div>
        
        {/* Login Form - exact match to reference */}
        <div className="w-full max-w-md px-6 sm:px-8 py-8 sm:py-10 bg-white rounded-lg border border-gray-100 shadow-md">
          <h2 className="text-2xl text-gray-800 dark:text-gray-800 font-bold mb-1">Welcome Back</h2>
          <p className="text-gray-500 mb-6 sm:mb-8">Please log in to access Ledger.ke</p>
          
          <form>
            <div className="mb-5 sm:mb-6">
              <TextInput variant="filled" size="md" label="Email" radius="md" onChange={e => setEmail(e.target.value)} placeholder="email@elevatecredit.africa" required/>
                    
            </div>
            
            <div className="mb-6 sm:mb-8">
              
              <PasswordInput variant="filled" type="password" size="md" label="Password" radius="md" onChange={e => setPassword(e.target.value)} placeholder="Your password" required mt="md"/>
            </div>

            
            
            {/* Add a link */}
            {/* <Link href="/dashboard"> */}
            <Button className="hover:bg-[#812b7b] dark:bg-[#812b7b] dark:text-white dark:hover:bg-white" radius="md" fullWidth size='md'  color='#9B4A95' onClick={submit} loading={isSubmitting}>
                Sign In
            </Button>
            {/* <Button className="hover:bg-[#812b7b] dark:bg-[#812b7b] dark:text-white dark:hover:bg-white" radius="md" fullWidth size='md'  color=' #9B4A95'>
                Sign In
            </Button>
            </Link> */}
          </form>
          
          <div className="mt-5 sm:mt-6 text-center">
            <p className="text-sm text-gray-600">
              {"Forgot Password? "}
              <Link href="/auth/reset-password" className="text-gray-900 hover:underline">Reset Password</Link>
            </p>
          </div>
        </div>
        
        {/* Trouble signing in link - exact position as reference */}
        <div className="mt-10 sm:mt-12 md:mt-16">
                    <a href="tel:+254799117020" className="text-sm text-gray-900 hover:underline">Trouble signing in? <span style={{ color: '#9B4A95' }}>Contact Support</span></a>

        </div>
      </div>
    </div>

  )
}
