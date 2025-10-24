'use client';

import { useState, useRef, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { useNotification } from '@/hooks/useNotification';
import { twoFactorSchema } from '@/lib/utils/validation';
import { verifyTwoFactor } from '@/lib/api/auth';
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

type TwoFactorFormValues = z.infer<typeof twoFactorSchema>;

interface TwoFactorInputProps {
  onVerify: () => void;
}

const TwoFactorInput = ({ onVerify }: TwoFactorInputProps) => {
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const { addNotification } = useNotification();
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  const form = useForm<TwoFactorFormValues>({
    resolver: zodResolver(twoFactorSchema),
    defaultValues: {
      code: '',
    },
  });

  // Focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  const handleInputChange = (index: number, value: string) => {
    // Only allow digits
    if (!/^\d*$/.test(value)) return;

    // Update form value
    const currentCode = form.getValues('code') || '';
    const newCode = currentCode.substring(0, index) + value + currentCode.substring(index + 1);
    form.setValue('code', newCode.padEnd(6, ' ').substring(0, 6));

    // Move to next input if value entered
    if (value && index < 5 && inputRefs.current[index + 1]) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !form.getValues('code')?.[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const onSubmit = async (data: TwoFactorFormValues) => {
    try {
      setIsLoading(true);
      await verifyTwoFactor({ code: data.code });
      addNotification({
        type: 'success',
        message: 'Two-factor authentication successful!',
      });
      onVerify();
    } catch (error: unknown) {
      addNotification({
        type: 'error',
        message: (error as Error).message || 'Invalid code. Please try again.',
      });
      form.reset();
      if (inputRefs.current[0]) {
        inputRefs.current[0].focus();
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mx-auto w-full max-w-md space-y-6">
      <div className="space-y-2 text-center">
        <h1 className="text-3xl font-bold">Two-Factor Authentication</h1>
        <p className="text-muted-foreground">
          Enter the 6-digit code from your authenticator app
        </p>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <FormField
            control={form.control}
            name="code"
            render={({ field }) => (
              <FormItem>
                <FormLabel className="sr-only">Authentication Code</FormLabel>
                <FormControl>
                  <div className="flex justify-center space-x-3">
                    {Array.from({ length: 6 }).map((_, index) => (
                      <Input
                        key={index}
                        ref={(el) => { inputRefs.current[index] = el; }}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        className="h-14 w-12 text-center text-2xl"
                        disabled={isLoading}
                        value={field.value?.[index] || ''}
                        onChange={(e) => handleInputChange(index, e.target.value)}
                        onKeyDown={(e) => handleKeyDown(index, e)}
                      />
                    ))}
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            className="w-full"
            disabled={isLoading || (form.getValues('code') || '').replace(/\s/g, '').length < 6}
          >
            {isLoading ? (
              <>
                <LoadingSpinner className="mr-2 h-4 w-4" />
                Verifying...
              </>
            ) : (
              'Verify'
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

export default TwoFactorInput;