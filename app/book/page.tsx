"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { SERVICES, TIME_SLOTS, PROPERTY_SIZES, type Service } from "@/lib/data";

const STEPS = [
  { id: 1, label: "Service" },
  { id: 2, label: "Date & Time" },
  { id: 3, label: "Details" },
  { id: 4, label: "Review" },
];

function generateDates(): { date: Date; label: string; dayName: string }[] {
  const dates = [];
  const today = new Date();
  for (let i = 1; i <= 14; i++) {
    const d = new Date(today);
    d.setDate(d.getDate() + i);
    dates.push({
      date: d,
      label: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      dayName: d.toLocaleDateString("en-US", { weekday: "short" }),
    });
  }
  return dates;
}

function StepIndicator({ currentStep }: { currentStep: number }) {
  return (
    <div className="flex items-center justify-center gap-2 mb-10">
      {STEPS.map((step, i) => (
        <div key={step.id} className="flex items-center gap-2">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-300 ${
              currentStep >= step.id
                ? "bg-primary text-white"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {currentStep > step.id ? (
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            ) : (
              step.id
            )}
          </div>
          <span
            className={`hidden sm:block text-sm font-medium transition-colors ${
              currentStep >= step.id
                ? "text-foreground"
                : "text-muted-foreground"
            }`}
          >
            {step.label}
          </span>
          {i < STEPS.length - 1 && (
            <div
              className={`w-8 sm:w-12 h-0.5 transition-colors ${
                currentStep > step.id ? "bg-primary" : "bg-muted"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function BookingContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const preselectedService = searchParams.get("service");

  const [step, setStep] = useState(1);
  const [selectedService, setSelectedService] = useState<Service | null>(
    preselectedService
      ? SERVICES.find((s) => s.id === preselectedService) || null
      : null
  );
  const [selectedDate, setSelectedDate] = useState<string>("");
  const [selectedTime, setSelectedTime] = useState<string>("");
  const [propertySize, setPropertySize] = useState<string>("");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    company: "",
    address: "",
    notes: "",
  });

  const dates = generateDates();

  useEffect(() => {
    if (preselectedService && selectedService) {
      setStep(2);
    }
  }, [preselectedService, selectedService]);

  const handleSubmit = () => {
    // In real app this would POST to API
    const bookingData = {
      service: selectedService,
      date: selectedDate,
      time: selectedTime,
      propertySize,
      ...formData,
    };
    // Store in sessionStorage for confirmation page
    sessionStorage.setItem("lastBooking", JSON.stringify(bookingData));
    router.push("/confirmation");
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-muted/30 to-background">
      {/* Header */}
      <div className="border-b bg-white/80 backdrop-blur-sm">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-white text-base">🌿</span>
            </div>
            <span
              className="text-lg font-bold"
              style={{ fontFamily: "var(--font-display)" }}
            >
              TerraCraft
            </span>
          </Link>
          <Link href="/">
            <Button variant="ghost" size="sm">
              ← Back to site
            </Button>
          </Link>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="text-center mb-6">
          <h1
            className="text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Book a Service
          </h1>
          <p className="text-muted-foreground mt-2">
            Select your service, pick a time, and we&apos;ll handle the rest.
          </p>
        </div>

        <StepIndicator currentStep={step} />

        {/* Step 1: Service Selection */}
        {step === 1 && (
          <div className="step-enter">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICES.map((service) => (
                <Card
                  key={service.id}
                  className={`cursor-pointer transition-all duration-200 hover:shadow-md ${
                    selectedService?.id === service.id
                      ? "ring-2 ring-primary shadow-md"
                      : "hover:-translate-y-0.5"
                  }`}
                  onClick={() => setSelectedService(service)}
                >
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <span className="text-3xl">{service.icon}</span>
                      {service.popular && (
                        <Badge className="bg-secondary text-white text-[10px]">
                          Popular
                        </Badge>
                      )}
                    </div>
                    <CardTitle className="text-base">{service.name}</CardTitle>
                    <CardDescription className="text-xs leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <div className="flex items-baseline gap-1">
                      <span className="text-xl font-bold text-primary">
                        ${service.price.toLocaleString()}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {service.priceUnit}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
            <div className="flex justify-end mt-8">
              <Button
                size="lg"
                disabled={!selectedService}
                onClick={() => setStep(2)}
              >
                Continue →
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Date & Time */}
        {step === 2 && (
          <div className="step-enter">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Pick a Date</CardTitle>
                <CardDescription>
                  Choose from available dates in the next two weeks
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex gap-2 overflow-x-auto pb-4 -mx-2 px-2">
                  {dates.map((d) => (
                    <button
                      key={d.label}
                      onClick={() => setSelectedDate(d.label)}
                      className={`flex-shrink-0 w-20 py-3 rounded-lg border text-center transition-all ${
                        selectedDate === d.label
                          ? "bg-primary text-white border-primary"
                          : "bg-white hover:border-primary/50"
                      }`}
                    >
                      <div className="text-xs font-medium opacity-70">
                        {d.dayName}
                      </div>
                      <div className="text-sm font-semibold mt-1">
                        {d.label}
                      </div>
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {selectedDate && (
              <Card className="mt-6 step-enter">
                <CardHeader>
                  <CardTitle className="text-xl">Pick a Time</CardTitle>
                  <CardDescription>
                    Available slots for {selectedDate}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                    {TIME_SLOTS.map((slot) => (
                      <button
                        key={slot.time}
                        disabled={!slot.available}
                        onClick={() => setSelectedTime(slot.time)}
                        className={`py-2.5 px-3 rounded-lg border text-sm font-medium transition-all ${
                          !slot.available
                            ? "bg-muted text-muted-foreground/40 cursor-not-allowed line-through"
                            : selectedTime === slot.time
                            ? "bg-primary text-white border-primary"
                            : "bg-white hover:border-primary/50"
                        }`}
                      >
                        {slot.time}
                      </button>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            <div className="flex justify-between mt-8">
              <Button variant="outline" size="lg" onClick={() => setStep(1)}>
                ← Back
              </Button>
              <Button
                size="lg"
                disabled={!selectedDate || !selectedTime}
                onClick={() => setStep(3)}
              >
                Continue →
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Contact Details */}
        {step === 3 && (
          <div className="step-enter">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Your Details</CardTitle>
                <CardDescription>
                  Tell us about yourself and the property
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Full Name *
                    </label>
                    <Input
                      placeholder="John Smith"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Company (optional)
                    </label>
                    <Input
                      placeholder="Acme Property Management"
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Email *
                    </label>
                    <Input
                      type="email"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">
                      Phone *
                    </label>
                    <Input
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1.5 block">
                    Property Address *
                  </label>
                  <Input
                    placeholder="1234 Main St, Phoenix AZ 85001"
                    value={formData.address}
                    onChange={(e) =>
                      setFormData({ ...formData, address: e.target.value })
                    }
                  />
                </div>

                <div>
                  <label className="text-sm font-medium mb-1.5 block">
                    Property Size
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {PROPERTY_SIZES.map((size) => (
                      <button
                        key={size.value}
                        onClick={() => setPropertySize(size.value)}
                        className={`py-2 px-3 rounded-lg border text-xs font-medium transition-all text-left ${
                          propertySize === size.value
                            ? "bg-primary text-white border-primary"
                            : "bg-white hover:border-primary/50"
                        }`}
                      >
                        {size.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="text-sm font-medium mb-1.5 block">
                    Notes (optional)
                  </label>
                  <Textarea
                    placeholder="Anything specific you'd like us to know about the property or project..."
                    rows={3}
                    value={formData.notes}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                  />
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between mt-8">
              <Button variant="outline" size="lg" onClick={() => setStep(2)}>
                ← Back
              </Button>
              <Button
                size="lg"
                disabled={
                  !formData.name ||
                  !formData.email ||
                  !formData.phone ||
                  !formData.address
                }
                onClick={() => setStep(4)}
              >
                Review Booking →
              </Button>
            </div>
          </div>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <div className="step-enter">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Review Your Booking</CardTitle>
                <CardDescription>
                  Please confirm everything looks correct
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Service */}
                <div className="flex items-start justify-between p-4 rounded-lg bg-muted/50">
                  <div>
                    <div className="text-sm text-muted-foreground">Service</div>
                    <div className="font-semibold mt-0.5 flex items-center gap-2">
                      <span>{selectedService?.icon}</span>
                      {selectedService?.name}
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-primary text-lg">
                      ${selectedService?.price.toLocaleString()}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {selectedService?.priceUnit}
                    </div>
                  </div>
                </div>

                {/* Date & Time */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-lg bg-muted/50">
                    <div className="text-sm text-muted-foreground">Date</div>
                    <div className="font-semibold mt-0.5">{selectedDate}</div>
                  </div>
                  <div className="p-4 rounded-lg bg-muted/50">
                    <div className="text-sm text-muted-foreground">Time</div>
                    <div className="font-semibold mt-0.5">{selectedTime}</div>
                  </div>
                </div>

                {/* Contact */}
                <div className="p-4 rounded-lg bg-muted/50 space-y-2">
                  <div className="text-sm text-muted-foreground mb-2">
                    Contact Information
                  </div>
                  <div className="grid sm:grid-cols-2 gap-x-8 gap-y-1 text-sm">
                    <div>
                      <span className="text-muted-foreground">Name: </span>
                      <span className="font-medium">{formData.name}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Email: </span>
                      <span className="font-medium">{formData.email}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Phone: </span>
                      <span className="font-medium">{formData.phone}</span>
                    </div>
                    {formData.company && (
                      <div>
                        <span className="text-muted-foreground">
                          Company:{" "}
                        </span>
                        <span className="font-medium">{formData.company}</span>
                      </div>
                    )}
                  </div>
                  <div className="text-sm mt-2">
                    <span className="text-muted-foreground">Address: </span>
                    <span className="font-medium">{formData.address}</span>
                  </div>
                  {formData.notes && (
                    <div className="text-sm mt-2">
                      <span className="text-muted-foreground">Notes: </span>
                      <span className="font-medium">{formData.notes}</span>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            <div className="flex justify-between mt-8">
              <Button variant="outline" size="lg" onClick={() => setStep(3)}>
                ← Back
              </Button>
              <Button size="lg" onClick={handleSubmit} className="min-w-[200px]">
                Confirm Booking ✓
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function BookPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="animate-pulse text-muted-foreground">Loading...</div>
        </div>
      }
    >
      <BookingContent />
    </Suspense>
  );
}
