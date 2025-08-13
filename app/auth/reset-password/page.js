'use client'

import Link from 'next/link'
import React, { useState } from 'react';
import {
  Button,
  TextInput,
  PasswordInput,
} from '@mantine/core';
import { useRouter } from 'next/navigation';
import { showNotification } from '@mantine/notifications';

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export default function ResetPassword() {
  const [email, setEmail] = useState('');
  const [otp, setOTP] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [otpSent, setOTPSent] = useState(false);
  const [otpVerified, setOTPVerified] = useState(false);

  const router = useRouter();

  const submit = async (e) => {
    e.preventDefault();
    if (!email) {
      showNotification({
        title: 'Error',
        message: 'Phone No. is required!',
        color: 'red',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/proxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: `/partner_lending.services.api.user.user.user_password_reset`,
          email: email,
        }),
      });


      const data = await response.json();

      if (response.ok) {
        showNotification({
          title: 'Success',
          message: 'Password reset OTP code has been sent to your phone!',
          color: 'green',
        });
        setOTPSent(true);
      } else {
        showNotification({
          title: 'Error',
          message: data?.message || 'Failed to send OTP.',
          color: 'red',
        });
      }
    } catch (error) {
      showNotification({
        title: 'Error',
        message: 'An unexpected error occurred.',
        color: 'red',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetNewPassword = async (e) => {
    e.preventDefault();

    if (!password || !otp || !confirmPassword) {
      showNotification({
        title: 'Error',
        message: 'All fields are required.',
        color: 'red',
      });
      return;
    }

    if (password !== confirmPassword) {
      showNotification({
        title: 'Error',
        message: 'Passwords do not match.',
        color: 'red',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/proxy", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          url: `/partner_lending.services.api.user.user.update_password`,
          email: email,
          new_password: password,
          confirm_password: confirmPassword,
          key: otp,
          logout_all_sessions: 1, // Optional, set to 1 to log out all sessions
        }),
      });

      const data = await response.json();

      if (response.ok) {
        showNotification({
          title: 'Success',
          message: 'Password reset successfully. You can now sign in.',
          color: 'green',
        });
        router.push('/auth/signin');
      } else {
        showNotification({
          title: 'Error',
          message: data?.message || 'Failed to reset password.',
          color: 'red',
        });
      }
    } catch (error) {
      showNotification({
        title: 'Error',
        message: 'An unexpected error occurred.',
        color: 'red',
      });
    } finally {
      setIsSubmitting(false);
    }
  };
    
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
          
          {/* Main text content - positioned exactly as in reference */}
          <div className="absolute top-[16%] left-[8%] text-white max-w-md pr-4">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">Maximize Your Operational Funds</h1>
            <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg">
              Speed up your cash flow by receiving funds instantly.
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
          <h2 className="text-2xl text-gray-800 dark:text-gray-800 font-bold mb-1">Forgot your password?</h2>
          <p className="text-gray-500 mb-6 sm:mb-8">Please reset your password and proceed to login</p>
          
          <form>
            <div className="space-y-4">
                  <TextInput variant="filled" label="Phone No." radius="md" size='md' value={email} onChange={(e) => setEmail(e.target.value)} placeholder="0799117020" required />
                  
                  {otpSent && (
                    <TextInput  variant="filled" label="OTP Code" radius="md" size='md' value={otp} onChange={(e) => setOTP(e.target.value)} placeholder="Enter OTP Code" required />
                  )}

                  {otpSent && (
                    <>
                      <PasswordInput variant="filled" label="New Password" radius="md" size='md' value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter New Password" required />
                      <PasswordInput variant="filled" label="Confirm Password" radius="md" size='md' value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm New Password" required />
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between mt-6">
                    {!otpSent && (
                    <Button size='md' fullWidth radius="md" color="#812b7b" onClick={submit} loading={isSubmitting}>
                        Send OTP
                    </Button>
                    )}
                    {/* {otpSent && !otpVerified && (
                    <Button size='md' fullWidth radius="md" color="#812b7b" onClick={verifyOTP} loading={isSubmitting}>
                        Verify OTP
                    </Button>
                    )} */}
                    {otpSent && (
                    <Button size='md' fullWidth radius="md" color="#812b7b" onClick={resetNewPassword} loading={isSubmitting}>
                        Reset New Password
                    </Button>
                    )}
                </div>

          </form>
          
          <div className="mt-5 sm:mt-6 text-center">
            <p className="text-sm text-gray-600">
              {"Have an account? "}
              <Link href="/auth/signin" className="text-gray-900 hover:underline">Sign In</Link>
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
