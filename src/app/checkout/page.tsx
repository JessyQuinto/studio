'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { Check, CreditCard, ShoppingBag, Truck } from 'lucide-react';
import { Separator } from '@/components/ui/separator';

const shippingSchema = z.object({
  fullName: z.string().min(2, 'Full name is required'),
  address: z.string().min(5, 'Address is required'),
  city: z.string().min(2, 'City is required'),
  zipCode: z.string().min(5, 'A valid zip code is required'),
});

const paymentSchema = z.object({
  cardName: z.string().min(2, 'Name on card is required'),
  cardNumber: z.string().length(16, 'Card number must be 16 digits'),
  expiry: z.string().regex(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Expiry must be in MM/YY format'),
  cvc: z.string().length(3, 'CVC must be 3 digits'),
});

export default function CheckoutPage() {
  const [activeTab, setActiveTab] = useState('shipping');
  const { toast } = useToast();

  const shippingForm = useForm<z.infer<typeof shippingSchema>>({
    resolver: zodResolver(shippingSchema),
    defaultValues: { fullName: '', address: '', city: '', zipCode: '' },
  });

  const paymentForm = useForm<z.infer<typeof paymentSchema>>({
    resolver: zodResolver(paymentSchema),
    defaultValues: { cardName: '', cardNumber: '', expiry: '', cvc: '' },
  });

  const handleShippingSubmit = (values: z.infer<typeof shippingSchema>) => {
    console.log('Shipping Info:', values);
    setActiveTab('payment');
  };

  const handlePaymentSubmit = (values: z.infer<typeof paymentSchema>) => {
    console.log('Payment Info:', values);
    setActiveTab('review');
  };

  const handlePlaceOrder = () => {
    toast({
      title: 'Order Placed!',
      description: 'Thank you for your purchase. A confirmation has been sent to your email.',
    });
    // Here you would typically redirect to a thank you page
  };

  return (
    <div className="container mx-auto px-4 py-12">
      <div className="max-w-3xl mx-auto">
        <h1 className="font-headline text-4xl font-bold text-center mb-8">Checkout</h1>
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3 mb-8">
            <TabsTrigger value="shipping" disabled={activeTab !== 'shipping'}><Truck className='mr-2 h-4 w-4'/>Shipping</TabsTrigger>
            <TabsTrigger value="payment" disabled={activeTab !== 'payment'}><CreditCard className='mr-2 h-4 w-4'/>Payment</TabsTrigger>
            <TabsTrigger value="review" disabled={activeTab !== 'review'}><Check className='mr-2 h-4 w-4'/>Review</TabsTrigger>
          </TabsList>

          <TabsContent value="shipping">
            <Card>
              <CardHeader>
                <CardTitle>Shipping Information</CardTitle>
                <CardDescription>Enter the address where you'd like your order to be delivered.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...shippingForm}>
                  <form onSubmit={shippingForm.handleSubmit(handleShippingSubmit)} className="space-y-4">
                    <FormField control={shippingForm.control} name="fullName" render={({ field }) => (
                      <FormItem><FormLabel>Full Name</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={shippingForm.control} name="address" render={({ field }) => (
                      <FormItem><FormLabel>Address</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <div className='grid grid-cols-2 gap-4'>
                    <FormField control={shippingForm.control} name="city" render={({ field }) => (
                      <FormItem><FormLabel>City</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    <FormField control={shippingForm.control} name="zipCode" render={({ field }) => (
                      <FormItem><FormLabel>Zip Code</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    </div>
                    <Button type="submit" className="w-full">Continue to Payment</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="payment">
            <Card>
              <CardHeader>
                <CardTitle>Payment Details</CardTitle>
                <CardDescription>Enter your payment information. This is a simulation.</CardDescription>
              </CardHeader>
              <CardContent>
                <Form {...paymentForm}>
                  <form onSubmit={paymentForm.handleSubmit(handlePaymentSubmit)} className="space-y-4">
                     <FormField control={paymentForm.control} name="cardName" render={({ field }) => (
                      <FormItem><FormLabel>Name on Card</FormLabel><FormControl><Input {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={paymentForm.control} name="cardNumber" render={({ field }) => (
                      <FormItem><FormLabel>Card Number</FormLabel><FormControl><Input placeholder='0000 0000 0000 0000' {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <div className='grid grid-cols-2 gap-4'>
                     <FormField control={paymentForm.control} name="expiry" render={({ field }) => (
                      <FormItem><FormLabel>Expiry (MM/YY)</FormLabel><FormControl><Input placeholder='MM/YY' {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                     <FormField control={paymentForm.control} name="cvc" render={({ field }) => (
                      <FormItem><FormLabel>CVC</FormLabel><FormControl><Input placeholder='123' {...field} /></FormControl><FormMessage /></FormItem>
                    )} />
                    </div>
                    <Button type="submit" className="w-full">Review Order</Button>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="review">
            <Card>
              <CardHeader>
                <CardTitle>Review Your Order</CardTitle>
                <CardDescription>Please confirm your order details before placing your order.</CardDescription>
              </CardHeader>
              <CardContent className='space-y-6'>
                <div className='space-y-2'>
                  <h3 className='font-semibold'>Shipping To:</h3>
                  <p className='text-muted-foreground'>{shippingForm.getValues('fullName')}<br />{shippingForm.getValues('address')}<br />{shippingForm.getValues('city')}, {shippingForm.getValues('zipCode')}</p>
                </div>
                 <Separator/>
                <div className='space-y-2'>
                  <h3 className='font-semibold'>Payment Method:</h3>
                  <p className='text-muted-foreground'>Card ending in {paymentForm.getValues('cardNumber').slice(-4)}</p>
                </div>
                <Separator/>
                <div className='flex justify-between items-center font-bold text-xl'>
                    <span>Total</span>
                    <span>$120.50</span>
                </div>
                <Button onClick={handlePlaceOrder} size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90">
                  <ShoppingBag className='mr-2 h-5 w-5' /> Place Order
                </Button>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
