"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export default function ConfirmationPage() {
  const [booking, setBooking] = useState<any>(null);

  useEffect(() => {
    const data = sessionStorage.getItem("lastBooking");
    if (data) {
      setBooking(JSON.parse(data));
    }
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-emerald-50/50 to-background flex items-center justify-center px-6">
      <div className="max-w-lg w-full text-center">
        {/* Success animation */}
        <div className="mb-8 animate-fade-up">
          <div className="w-20 h-20 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-primary/20">
            <svg
              className="w-10 h-10 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2.5}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1
            className="text-3xl sm:text-4xl font-bold mb-3"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Booking Confirmed!
          </h1>
          <p className="text-muted-foreground text-lg">
            We&apos;ve received your request and will be in touch shortly.
          </p>
        </div>

        {booking && (
          <Card
            className="mb-8 text-left animate-fade-up"
            style={{ animationDelay: "0.2s" }}
          >
            <CardContent className="pt-6 space-y-4">
              <div className="flex items-center justify-between pb-4 border-b">
                <div>
                  <div className="text-sm text-muted-foreground">Service</div>
                  <div className="font-semibold flex items-center gap-2">
                    <span>{booking.service?.icon}</span>
                    {booking.service?.name}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-bold text-primary">
                    ${booking.service?.price?.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {booking.service?.priceUnit}
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-muted-foreground">Date</span>
                  <div className="font-medium">{booking.date}</div>
                </div>
                <div>
                  <span className="text-muted-foreground">Time</span>
                  <div className="font-medium">{booking.time}</div>
                </div>
                <div className="col-span-2">
                  <span className="text-muted-foreground">Booked by</span>
                  <div className="font-medium">{booking.name}</div>
                  <div className="text-muted-foreground text-xs">
                    {booking.email}
                  </div>
                </div>
              </div>
              <div className="pt-4 border-t">
                <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
                  <strong>Booking ID:</strong> BK-
                  {Math.random().toString(36).substring(2, 8).toUpperCase()}
                  <br />A confirmation email has been sent to {booking.email}
                </div>
              </div>
            </CardContent>
          </Card>
        )}

        <div
          className="flex flex-col sm:flex-row gap-3 justify-center animate-fade-up"
          style={{ animationDelay: "0.4s" }}
        >
          <Link href="/book">
            <Button variant="outline" size="lg" className="w-full sm:w-auto">
              Book Another Service
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button size="lg" className="w-full sm:w-auto">
              View Dashboard →
            </Button>
          </Link>
        </div>

        <p
          className="text-xs text-muted-foreground mt-8 animate-fade-up"
          style={{ animationDelay: "0.5s" }}
        >
          This is a demo booking system. No actual services will be scheduled.
        </p>
      </div>
    </div>
  );
}
