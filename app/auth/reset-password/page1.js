'use client'

import Link from 'next/link'
import AuthImage from '../auth-image'
import Logo from '@/components/ui/logo'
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
        message: 'Email is required!',
        color: 'red',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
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

  const verifyOTP = async (e) => {
    e.preventDefault();

    if (!otp) {
      showNotification({
        title: 'Error',
        message: 'OTP is required!',
        color: 'red',
      });
      return;
    }

    // check maximum siz characters for otp
    if (otp.length < 6 || otp.length > 6) {
      showNotification({
        title: 'Error',
        message: 'OTP must be 6 characters long.',
        color: 'red',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch(`${API_URL}/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, otp }),
      });

      const data = await response.json();

      if (response.ok) {
        showNotification({
          title: 'Success',
          message: 'OTP verified successfully.',
          color: 'green',
        });
        setOTPVerified(true);
      } else {
        showNotification({
          title: 'Error',
          message: data?.message || 'Invalid OTP.',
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

    if (!password || !confirmPassword) {
      showNotification({
        title: 'Error',
        message: 'All password fields are required.',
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
      const response = await fetch(`${API_URL}/reset-new-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok) {
        showNotification({
          title: 'Success',
          message: 'Password reset successfully. You can now sign in.',
          color: 'green',
        });
        router.push('/signin');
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
    <main className="bg-white dark:bg-gray-900">
      <div className="relative md:flex">
        <div className="md:w-1/2">
          <div className="min-h-[100dvh] h-full flex flex-col after:flex-1">
            <div className="max-w-sm mx-auto mt-24 px-4 py-8">
              <Logo />
            </div>

            <div className="max-w-sm mx-auto w-full px-4 py-2">
              <h1 className="text-xl text-gray-800 dark:text-gray-100 font-bold mb-6">Reset Password</h1>
              <form>
                <div className="space-y-4">
                  <TextInput label="Email" radius="md" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@mizigo.com" required />
                  
                  {otpSent && (
                    <TextInput label="OTP Code" radius="md" value={otp} onChange={(e) => setOTP(e.target.value)} placeholder="Enter OTP Code" required />
                  )}

                  {otpVerified && (
                    <>
                      <PasswordInput label="New Password" radius="md" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Enter New Password" required />
                      <PasswordInput label="Confirm Password" radius="md" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} placeholder="Confirm New Password" required />
                    </>
                  )}
                </div>

                <div className="flex items-center justify-between mt-6">
                  {!otpSent && (
                    <Button radius="md" color="#e4522e" onClick={submit} loading={isSubmitting}>
                      Send OTP
                    </Button>
                  )}
                  {otpSent && !otpVerified && (
                    <Button radius="md" color="#e4522e" onClick={verifyOTP} loading={isSubmitting}>
                      Verify OTP
                    </Button>
                  )}
                  {otpVerified && (
                    <Button radius="md" color="#e4522e" onClick={resetNewPassword} loading={isSubmitting}>
                      Reset New Password
                    </Button>
                  )}
                </div>
              </form>

              <div className="pt-5 mt-6 border-t border-gray-100 dark:border-gray-700/60">
                <div className="text-sm">
                  Have an account?{' '}
                  <Link className="font-medium text-orange-500 hover:text-orange-600 dark:hover:text-orange-400" href="/signin">
                    Sign In
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <AuthImage />
      </div>
    </main>
  );
}
