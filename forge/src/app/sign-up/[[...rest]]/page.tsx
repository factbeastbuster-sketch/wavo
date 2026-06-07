import { SignUp } from '@clerk/nextjs';

export default function SignUpPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-bg-base">
      <div className="w-full max-w-md p-6">
        <div className="text-center mb-8">
          <h1 className="text-xl font-medium text-text-primary">Create Account</h1>
          <p className="text-sm text-text-secondary mt-1">Start building websites with AI</p>
        </div>
        <SignUp
          appearance={{
            elements: {
              rootBox: 'w-full',
              card: 'bg-bg-surface border border-border-base shadow-none',
              headerTitle: 'text-text-primary',
              headerSubtitle: 'text-text-secondary',
              socialButtonsBlockButton: 'bg-bg-elevated border border-border-base text-text-primary hover:bg-bg-hover',
              formFieldLabel: 'text-text-secondary',
              formFieldInput: 'bg-bg-surface border-border-base text-text-primary',
              footerActionText: 'text-text-secondary',
              footerActionLink: 'text-blue',
              dividerText: 'text-text-muted',
              dividerLine: 'bg-border-dim',
              formButtonPrimary: 'bg-[#F7F7F7] text-[#080808] hover:opacity-85',
            },
          }}
        />
      </div>
    </div>
  );
}