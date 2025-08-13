"use client"

import Link from 'next/link'
import React, { useState, useEffect, Suspense } from 'react';
import {
    Button,
    Text,
    TextInput,
    Alert
} from "@mantine/core";

import { useMediaQuery } from "@mantine/hooks";
import { showNotification } from '@mantine/notifications';
import { signIn } from "next-auth/react";
import { IconAlertCircle } from '@tabler/icons-react';
import { useRouter, useSearchParams } from "next/navigation";
import { getSafeCallbackUrl } from '@/lib/auth-utils';

function TwoFactorAuthForm() {
    const mobile_match = useMediaQuery('(max-width: 425px)');
    const [otp, setOtp] = useState(['', '', '', '', '', '']);
    const router = useRouter();
    const searchParams = useSearchParams();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [tmpId, setTmpId] = useState('');
    const [email, setEmail] = useState('');
    const [sessionId, setSessionId] = useState('');
    const [callbackUrl, setCallbackUrl] = useState(null);

    useEffect(() => {
        const tmpIdParam = searchParams.get('tmp_id');
        const emailParam = searchParams.get('email');
        const sessionIdParam = searchParams.get('session_id');
        const callbackUrlParam = searchParams.get('callbackUrl');
        
        if (!tmpIdParam || !emailParam || !sessionIdParam) {
            router.push('/auth/signin');
            return;
        }
        
        setTmpId(tmpIdParam);
        setEmail(emailParam);
        setSessionId(sessionIdParam);
        
        // Handle callback URL
        if (callbackUrlParam) {
            const safeUrl = getSafeCallbackUrl(callbackUrlParam);
            setCallbackUrl(safeUrl !== '/' ? safeUrl : null);
        }
    }, [searchParams, router]);

    const handleOtpChange = (index, value) => {
        // Only allow single digit
        if (value.length > 1) return;
        
        // Only allow numbers
        if (value && !/^\d$/.test(value)) return;
        
        const newOtp = [...otp];
        newOtp[index] = value;
        setOtp(newOtp);
        
        // Auto-focus next input
        if (value && index < 5) {
            const nextInput = document.getElementById(`otp-${index + 1}`);
            if (nextInput) nextInput.focus();
        }
        
        // Auto-submit when all 6 digits are entered
        if (value && index === 5) {
            // Check if all fields are filled
            const isComplete = newOtp.every(digit => digit !== '');
            if (isComplete) {
                // Small delay to ensure state is updated
                setTimeout(() => {
                    handleAutoSubmit(newOtp);
                }, 100);
            }
        }
    };

    const handleKeyDown = (index, e) => {
        // Handle backspace
        if (e.key === 'Backspace' && !otp[index] && index > 0) {
            const prevInput = document.getElementById(`otp-${index - 1}`);
            if (prevInput) prevInput.focus();
        }
        
        // Handle paste
        if (e.key === 'v' && (e.ctrlKey || e.metaKey)) {
            e.preventDefault();
            navigator.clipboard.readText().then(text => {
                const digits = text.replace(/\D/g, '').slice(0, 6);
                const newOtp = [...otp];
                for (let i = 0; i < digits.length && i < 6; i++) {
                    newOtp[i] = digits[i];
                }
                setOtp(newOtp);
                
                // Focus the next empty input or the last one
                const nextIndex = Math.min(digits.length, 5);
                const nextInput = document.getElementById(`otp-${nextIndex}`);
                if (nextInput) nextInput.focus();
                
                // Auto-submit if 6 digits were pasted
                if (digits.length === 6) {
                    setTimeout(() => {
                        handleAutoSubmit(newOtp);
                    }, 100);
                }
            });
        }
    };

    const handleAutoSubmit = async (otpArray) => {
        const otpString = otpArray.join('');
        
        if (otpString.length !== 6) return;
        
        setIsSubmitting(true);

        try {
            const result = await signIn("credentials", {
                redirect: false,
                email,
                otp: otpString,
                tmp_id: tmpId,
                session_id: sessionId,
                is_2fa: true,
            });

            console.log("2FA Login Result Data", result);

            setIsSubmitting(false);

            if (result.error) {
                showNotification({
                    title: "Error",
                    message: result.error || "Invalid OTP",
                    color: "red",
                });
                console.log("An Error Occurred", result.error);
            } else {
                showNotification({
                    title: "Success",
                    message: "Login Successful",
                    color: "green",
                });
                
                // Wait a bit for session to be established then redirect
                setTimeout(() => {
                  // Redirect to callbackUrl if present, else let middleware handle it
                  if (callbackUrl) {
                    window.location.href = callbackUrl;
                  } else {
                    // Force a hard redirect to ensure middleware runs with fresh session
                    window.location.href = "/";
                  }
                }, 300);
            }
        } catch (error) {
            setIsSubmitting(false);
            showNotification({
                title: "Error",
                message: "Something went wrong. Please try again.",
                color: "red",
            });
        }
    };

    async function submit(event) {
        event.preventDefault();

        const otpString = otp.join('');
        
        if (!otpString) {
            showNotification({
                title: "Error",
                message: "OTP is required!",
                color: "red",
            });
            return;
        }

        if (otpString.length !== 6) {
            showNotification({
                title: "Error",
                message: "OTP must be 6 digits!",
                color: "red",
            });
            return;
        }

        await handleAutoSubmit(otp);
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
                        <span className="text-xl sm:text-2xl text-yellow-400">🔐</span>
                    </div>
                    
                    {/* Main text content - positioned exactly as in reference */}
                    <div className="absolute top-[16%] left-[8%] text-white max-w-md pr-4">
                        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold leading-tight">Secure Your Account</h1>
                        <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg">
                            Enter the 6-digit verification code from your authenticator app.
                        </p>
                    </div>
                    
                    {/* Person with laptop image - well responsive on mobile */}
                    <div className="absolute bottom-0 right-0 w-[100%] flex justify-end items-end">
                        <img src="/images/person.png" alt="Person using laptop" className="w-auto h-auto max-h-[400px] sm:max-h-[450px] md:max-h-[500px] lg:max-h-[600px]" />
                    </div>
                    
                    {/* Floating icons around the person - hidden on mobile */}
                    {/* Shield icon */}
                    <div className="hidden md:flex absolute bottom-[35%] left-[18%] w-16 md:w-18 h-16 md:h-18 items-center justify-center rounded-full" style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.3)'
                    }}>
                        <span className="text-2xl text-yellow-400">🛡️</span>
                    </div>
                    {/* Lock icon */}
                    <div className="hidden md:flex absolute bottom-[45%] left-[28%] w-16 md:w-18 h-16 md:h-18 items-center justify-center rounded-full" style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.3)'
                    }}>
                        <span className="text-2xl text-gray-700">🔒</span>
                    </div>
                    {/* Key icon */}
                    <div className="hidden md:flex absolute bottom-[22%] left-[22%] w-16 md:w-18 h-16 md:h-18 items-center justify-center rounded-full" style={{
                        backgroundColor: 'rgba(255, 255, 255, 0.3)'
                    }}>
                        <span className="text-2xl text-yellow-400">🔑</span>
                    </div>
                </div>
            </div>
            
            {/* Right Side - 2FA Form */}
            <div className="w-full md:w-1/2 bg-white flex flex-col items-center justify-center py-10 md:py-0 px-4 md:px-0">
                {/* Logo - Centered exactly as in reference */}
                <div className="mb-8 md:mb-10 w-full flex justify-center">
                    <img src="/images/logo.png" alt="Ledger.ke Logo" className="h-14 sm:h-16 md:h-20" />
                </div>
                
                {/* 2FA Form - exact match to reference */}
                <div className="w-full max-w-md px-6 sm:px-8 py-8 sm:py-10 bg-white rounded-xl border border-gray-100 shadow-md">
                    
                    <form onSubmit={submit}>
                        <div className="mb-6 sm:mb-8">
                            <div className="text-center mb-6">
                                <h3 className="text-xl font-semibold text-gray-800 mb-2">Enter Authenticator Code</h3>
                                <p className="text-sm text-gray-500 mb-4">Open your Microsoft or Google authenticator app and enter the 6-digit code for this account</p>
                            {/* add mantine alert for first time users to check their email scan qrcode and setuptheir preffered auth app either Microsoft or Google Authenticator app */}
                            
                            </div>

                            <Alert radius="md" mb="md" icon={<IconAlertCircle size={16} />} title="Set Up Authenticator App" color="orange">
                                <p>For first-time users, please check your email for a QR code. Scan it with your preferred authenticator app (Microsoft or Google) and proceed to set the code below.</p>
                            </Alert>
                            
                            <div className="flex justify-center gap-3 mb-4">
                                {otp.map((digit, index) => (
                                    <input
                                        key={index}
                                        id={`otp-${index}`}
                                        type="text"
                                        value={digit}
                                        onChange={(e) => handleOtpChange(index, e.target.value)}
                                        onKeyDown={(e) => handleKeyDown(index, e)}
                                        className="w-12 h-12 text-center text-xl font-bold border-2 border-gray-300 rounded-xl focus:border-[#9B4A95] focus:outline-none focus:ring-2 focus:ring-[#9B4A95]/20 transition-colors"
                                        maxLength={1}
                                        autoComplete="off"
                                        inputMode="numeric"
                                        pattern="[0-9]*"
                                        placeholder="●"
                                    />
                                ))}
                            </div>
                            
                            <div className="text-center">
                                <p className="text-xs text-gray-400">Codes refresh every 30 seconds</p>
                            </div>
                        </div>
                        
                        <Button 
                            className="hover:bg-[#812b7b] dark:bg-[#812b7b] dark:text-white hover:text-white dark:hover:bg-white" 
                            radius="md" 
                            fullWidth 
                            size='md'  
                            color='#9B4A95' 
                            type="submit"
                            loading={isSubmitting}
                            disabled={otp.join('').length !== 6}
                        >
                            {isSubmitting ? 'Verifying...' : 'Verify & Sign In'}
                        </Button>
                    </form>
                    
                    <div className="mt-5 sm:mt-6 text-center">
                        <p className="text-sm text-gray-600">
                            {"Having trouble? "}
                            <Link href="/auth/signin" className="text-gray-900 hover:underline">Back to Sign In</Link>
                        </p>
                    </div>
                </div>
                
                {/* Trouble signing in link - exact position as reference */}
                <div className="mt-10 sm:mt-12 md:mt-16">
                    <a href="tel:+254799117020" className="text-sm text-gray-900 hover:underline">
                        Trouble signing in? <span style={{ color: '#9B4A95' }}>Contact Support</span>
                    </a>
                </div>
            </div>
        </div>
    );
}

// Loading component for Suspense fallback
function LoadingSpinner() {
    return (
        <div className="flex flex-col-reverse md:flex-row min-h-screen w-full">
            {/* Left Side - Hero Section */}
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
                        <p className="mt-4 sm:mt-5 text-sm sm:text-base md:text-lg">
                            Please wait while we prepare your authentication.
                        </p>
                    </div>
                </div>
            </div>
            
            {/* Right Side - Loading */}
            <div className="w-full md:w-1/2 bg-white flex flex-col items-center justify-center py-10 md:py-0 px-4 md:px-0">
                <div className="mb-8 md:mb-10 w-full flex justify-center">
                    <img src="/images/logo.png" alt="Ledger.ke Logo" className="h-14 sm:h-16 md:h-20" />
                </div>
                <div className="w-full max-w-md px-6 sm:px-8 py-8 sm:py-10 bg-white rounded-xl border border-gray-100 shadow-md">
                    <div className="text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#9B4A95] mx-auto mb-4"></div>
                        <p className="text-gray-500">Loading authentication...</p>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default function TwoFactorAuth() {
    return (
        <Suspense fallback={<LoadingSpinner />}>
            <TwoFactorAuthForm />
        </Suspense>
    );
}
