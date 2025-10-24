'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNotification } from '@/hooks/useNotification';
import { passwordResetRequestSchema, passwordResetSchema } from '@/lib/utils/validation';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import LoadingSpinner from '@/components/shared/LoadingSpinner';
import { requestPasswordReset, resetPassword } from '@/lib/api/auth';

type PasswordResetRequestFormValues = z.infer<typeof passwordResetRequestSchema>;
type PasswordResetFormValues = z.infer<typeof passwordResetSchema>;

interface PasswordResetFormProps {
  token?: string;
}

const PasswordResetForm = ({ token }: PasswordResetFormProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const router = useRouter();
  const { addNotification } = useNotification();

  const requestForm = useForm<PasswordResetRequestFormValues>({
    resolver: zodResolver(passwordResetRequestSchema),
    defaultValues: {
      email: '',
    },
  });

  const resetForm = useForm<PasswordResetFormValues>({
    resolver: zodResolver(passwordResetSchema),
    defaultValues: {
      token: token || '',
      password: '',
      confirmPassword: '',
    },
  });

  const onSubmitRequest = async (data: PasswordResetRequestFormValues) => {
    try {
      setIsLoading(true);
      await requestPasswordReset(data);
      setIsSubmitted(true);
      addNotification({
        type: 'success',
        message: 'Password reset instructions sent to your email.',
      });
    } catch (error: unknown) {
      addNotification({
        type: 'error',
        message: (error as Error).message || 'Failed to send reset instructions. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const onSubmitReset = async (data: PasswordResetFormValues) => {
    try {
      setIsLoading(true);
      await resetPassword(data);
      addNotification({
        type: 'success',
        message: 'Password reset successful! You can now sign in with your new password.',
      });
      router.push('/login');
    } catch (error: unknown) {
      addNotification({
        type: 'error',
        message: (error as Error).message || 'Failed to reset password. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  if (token) {
    return (
      <div className="mx-auto w-full max-w-md space-y-6">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold">Reset your password</h1>
          <p className="text-muted-foreground">
            Enter your new password below
          </p>
        </div>

        <Form {...resetForm}>
          <form onSubmit={resetForm.handleSubmit(onSubmitReset)} className="space-y-4">
            <FormField
              control={resetForm.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>New Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="••••••••"
                      type="password"
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={resetForm.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input
                      placeholder="••••••••"
                      type="password"
                      disabled={isLoading}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <input type="hidden" {...resetForm.register('token')} value={token} />

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <LoadingSpinner className="mr-2 h-4 w-4" />
                  Resetting password...
                </>
              ) : (
                'Reset Password'
              )}
            </Button>
          </form>
        </Form>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="mx-auto w-full max-w-md space-y-6 text-center">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold">Check your email</h1>
          <p className="text-muted-foreground">
            We&apos;ve sent password reset instructions to your email address.
          </p>
        </div>
        <Button
          variant="link"
          className="p-0 text-sm"
          onClick={() => setIsSubmitted(false)}
        >
          Didn&apos;t receive the email? Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Forgot your password?</h1>
        <p className="text-muted-foreground">
          Enter your email address and we&apos;ll send you reset instructions
        </p>
      </div>

      <Form {...requestForm}>
        <form onSubmit={requestForm.handleSubmit(onSubmitRequest)} className="space-y-4">
          <FormField
            control={requestForm.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input
                    placeholder="your.email@example.com"
                    type="email"
                    disabled={isLoading}
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <LoadingSpinner className="mr-2 h-4 w-4" />
                Sending instructions...
              </>
            ) : (
              'Send Reset Instructions'
            )}
          </Button>
        </form>
      </Form>

      <div className="text-center text-sm">
        <Button
          variant="link"
          className="p-0 text-sm"
          onClick={() => router.push('/login')}
        >
          Back to sign in
        </Button>
      </div>
    </div>
  );
};

export default PasswordResetForm;