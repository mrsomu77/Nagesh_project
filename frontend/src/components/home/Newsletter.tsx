import React, { useState } from 'react';
import { Mail, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { toast } from 'sonner';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    // Simulate subscription
    await new Promise(resolve => setTimeout(resolve, 1000));
    toast.success('Successfully subscribed to newsletter!');
    setEmail('');
    setLoading(false);
  };

  return (
    <section className="py-12 lg:py-16 bg-steel-dark text-primary-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="w-16 h-16 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
            <Mail className="w-8 h-8 text-primary" />
          </div>
          <h2 className="font-display text-2xl lg:text-3xl font-bold mb-3">
            Subscribe to Our Newsletter
          </h2>
          <p className="text-primary-foreground/70 mb-8 max-w-lg mx-auto">
            Get the latest updates on new products, special offers, and industrial insights delivered to your inbox.
          </p>
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-12 bg-steel border-steel-light text-primary-foreground placeholder:text-primary-foreground/50 focus:border-primary"
              required
            />
            <Button 
              type="submit" 
              size="lg" 
              className="h-12 bg-primary hover:bg-industrial-orange-dark shrink-0"
              disabled={loading}
            >
              {loading ? 'Subscribing...' : 'Subscribe'}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </form>
          <p className="text-sm text-primary-foreground/50 mt-4">
            By subscribing, you agree to our Privacy Policy. Unsubscribe anytime.
          </p>
        </div>
      </div>
    </section>
  );
};
