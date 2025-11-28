'use client';

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { useToast } from '@/hooks/use-toast';
import { submitContactForm, type FormState } from '@/app/contact/actions';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full">
      {pending ? 'Sending...' : 'Send Message'}
    </Button>
  );
}

export function ContactForm() {
  const { toast } = useToast();
  const initialState: FormState = { message: '' };
  const [state, formAction] = useFormState(submitContactForm, initialState);

  useEffect(() => {
    if (state.message) {
      if (state.issues) {
        toast({
          title: 'Error',
          description: state.message,
          variant: 'destructive',
        });
      } else {
        toast({
          title: 'Success',
          description: state.message,
        });
        // Consider resetting form here
      }
    }
  }, [state, toast]);
  
  const getErrorForField = (fieldName: string) => {
    if (state.issues) {
      // This is a simplified error mapping. For a real app, you might want more robust logic.
      const emailError = state.issues.find(issue => issue.includes('email'));
      const nameError = state.issues.find(issue => issue.includes('Name'));
      const messageError = state.issues.find(issue => issue.includes('Message'));
      const captchaError = state.issues.find(issue => issue.includes('robot'));

      if (fieldName === 'email' && emailError) return emailError;
      if (fieldName === 'name' && nameError) return nameError;
      if (fieldName === 'message' && messageError) return messageError;
      if (fieldName === 'captcha' && captchaError) return captchaError;
    }
    return null;
  };

  return (
    <form action={formAction} className="space-y-6">
      <div className="space-y-2">
        <Label htmlFor="name">Name</Label>
        <Input
          id="name"
          name="name"
          placeholder="Your Name"
          defaultValue={state.fields?.name}
          aria-describedby="name-error"
        />
        {getErrorForField('name') && <p id="name-error" className="text-sm font-medium text-destructive">{getErrorForField('name')}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          name="email"
          type="email"
          placeholder="your.email@example.com"
          defaultValue={state.fields?.email}
          aria-describedby="email-error"
        />
        {getErrorForField('email') && <p id="email-error" className="text-sm font-medium text-destructive">{getErrorForField('email')}</p>}
      </div>
      <div className="space-y-2">
        <Label htmlFor="message">Message</Label>
        <Textarea
          id="message"
          name="message"
          placeholder="Your message..."
          className="min-h-[120px]"
          defaultValue={state.fields?.message}
          aria-describedby="message-error"
        />
        {getErrorForField('message') && <p id="message-error" className="text-sm font-medium text-destructive">{getErrorForField('message')}</p>}
      </div>
      <div className="flex items-center space-x-2">
        <Checkbox id="captcha" name="captcha" aria-describedby="captcha-error" />
        <Label htmlFor="captcha" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
          I am not a robot
        </Label>
      </div>
       {getErrorForField('captcha') && <p id="captcha-error" className="text-sm font-medium text-destructive">{getErrorForField('captcha')}</p>}
      
      <SubmitButton />
    </form>
  );
}
