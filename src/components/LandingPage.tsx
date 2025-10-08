import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Music,
  Calendar,
  Headphones,
  Package,
  Users,
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
} from "lucide-react";

interface LandingPageProps {
  navigate: (path: string) => void;
}

export function LandingPage({ navigate }: LandingPageProps) {
  const services = [
    {
      icon: <Calendar className="w-8 h-8" />,
      title: "Event Scheduling",
      description:
        "Professional event planning and sound system coordination for your perfect day.",
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: "Equipment Rentals",
      description:
        "High-quality audio equipment rentals with professional setup and support.",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "On-Site Support",
      description:
        "Expert technicians ensuring flawless audio throughout your entire event.",
    },
    {
      icon: <Package className="w-8 h-8" />,
      title: "Custom Packages",
      description:
        "Tailored solutions designed specifically for your unique event requirements.",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="relative z-50 bg-black/20 backdrop-blur-md border-b border-purple-500/20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Music className="w-8 h-8 text-purple-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Tripler's Audio Visual
              </span>
            </div>
            <nav className="hidden md:flex items-center space-x-8">
              <a
                href="#home"
                className="hover:text-purple-400 transition-colors"
              >
                Home
              </a>
              <a
                href="#services"
                className="hover:text-purple-400 transition-colors"
              >
                Services
              </a>
              <a
                href="#about"
                className="hover:text-purple-400 transition-colors"
              >
                About
              </a>
              <a
                href="#contact"
                className="hover:text-purple-400 transition-colors"
              >
                Contact
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-center justify-center overflow-hidden"
      >
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1639682687092-0264e96cbb71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25jZXJ0JTIwZXZlbnQlMjBzb3VuZCUyMHN5c3RlbSUyMHN0YWdlJTIwbGlnaHRzfGVufDF8fHx8MTc1ODc3NzE4Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Concert stage with lighting"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-purple-900/50 via-transparent to-slate-900/80"></div>
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
            Schedule Your Perfect Sound Experience
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-slate-300 max-w-2xl mx-auto">
            Professional audio solutions for events of any size.
            From intimate gatherings to massive concerts, we
            make your sound dreams reality.
          </p>
          <Button
            onClick={() => navigate("/register")}
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 text-lg px-8 py-6 rounded-full shadow-2xl shadow-purple-500/30 hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
          >
            Get Started Today
          </Button>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Our Services
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Comprehensive audio solutions tailored to make
              your event unforgettable
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card
                key={index}
                className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20 hover:border-purple-400/40 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-purple-500/20"
              >
                <CardHeader className="text-center">
                  <div className="text-purple-400 mb-4 flex justify-center">
                    {service.icon}
                  </div>
                  <CardTitle className="text-white">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-slate-400 text-center">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="py-20 px-6 bg-gradient-to-r from-slate-900/50 to-purple-900/30"
      >
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                About SoundEvent Pro
              </h2>
              <p className="text-lg text-slate-300 mb-6">
                With over 15 years of experience in professional
                audio production, we've powered thousands of
                successful events across the globe. Our team of
                certified audio engineers and state-of-the-art
                equipment ensure every note, every word, and
                every moment is heard with crystal clarity.
              </p>
              <p className="text-lg text-slate-300 mb-8">
                From intimate weddings to massive festivals,
                corporate presentations to live concerts, we
                bring the same level of dedication and expertise
                to every project. Your sound is our passion.
              </p>
              <Button
                onClick={() => navigate("/register")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0 shadow-lg shadow-purple-500/25"
              >
                Start Your Project
              </Button>
            </div>
            <div className="relative">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1615268734097-12b6b02ca8ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzb3VuZCUyMGVuZ2luZWVyJTIwbWl4aW5nJTIwY29uc29sZXxlbnwxfHx8fDE3NTg3NzcxODV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Sound engineer at mixing console"
                className="rounded-lg shadow-2xl shadow-purple-500/20"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-purple-600/20 to-pink-600/20 rounded-lg"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Get In Touch
            </h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              Ready to make your event sound amazing? Let's
              discuss your needs
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            <Card className="bg-gradient-to-b from-slate-800/50 to-slate-900/50 border-purple-500/20">
              <CardHeader>
                <CardTitle className="text-white">
                  Send us a message
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div>
                  <Label htmlFor="name">Name</Label>
                  <Input
                    id="name"
                    placeholder="Your name"
                    className="bg-slate-800/50 border-purple-500/20 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    className="bg-slate-800/50 border-purple-500/20 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your event..."
                    className="bg-slate-800/50 border-purple-500/20 text-white min-h-32"
                  />
                </div>
                <Button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 border-0">
                  Send Message
                </Button>
              </CardContent>
            </Card>

            <div className="space-y-8">
              <div>
                <h3 className="text-2xl font-bold mb-6 text-white">
                  Contact Information
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center space-x-3">
                    <Phone className="w-5 h-5 text-purple-400" />
                    <span className="text-slate-300">
                      +639366811261
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Mail className="w-5 h-5 text-purple-400" />
                    <span className="text-slate-300">
                      tripler'saudio@gmail.com
                    </span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <MapPin className="w-5 h-5 text-purple-400" />
                    <span className="text-slate-300">
                      San Pascual, Ubay, Bohol
                    </span>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold mb-6 text-white">
                  Follow Us
                </h3>
                <div className="flex space-x-4">
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                  >
                    <Facebook className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                  >
                    <Twitter className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="border-purple-500/50 text-purple-400 hover:bg-purple-500/10"
                  >
                    <Instagram className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black/50 backdrop-blur-md border-t border-purple-500/20 py-12 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Music className="w-6 h-6 text-purple-400" />
                <span className="text-lg font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  SoundEvent Pro
                </span>
              </div>
              <p className="text-slate-400">
                Professional audio solutions for unforgettable
                events.
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-white">
                Quick Links
              </h4>
              <div className="space-y-2">
                <a
                  href="#home"
                  className="block text-slate-400 hover:text-purple-400 transition-colors"
                >
                  Home
                </a>
                <a
                  href="#services"
                  className="block text-slate-400 hover:text-purple-400 transition-colors"
                >
                  Services
                </a>
                <a
                  href="#about"
                  className="block text-slate-400 hover:text-purple-400 transition-colors"
                >
                  About
                </a>
                <a
                  href="#contact"
                  className="block text-slate-400 hover:text-purple-400 transition-colors"
                >
                  Contact
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-white">
                Services
              </h4>
              <div className="space-y-2">
                <p className="text-slate-400">
                  Event Scheduling
                </p>
                <p className="text-slate-400">
                  Equipment Rentals
                </p>
                <p className="text-slate-400">
                  On-Site Support
                </p>
                <p className="text-slate-400">
                  Custom Packages
                </p>
              </div>
            </div>

            <div>
              <h4 className="font-bold mb-4 text-white">
                Contact
              </h4>
              <div className="space-y-2">
                <p className="text-slate-400">+639366811261</p>
                <p className="text-slate-400">
                  tripler'saudio@gmail.com
                </p>
                <p className="text-slate-400">
                  Tripler's Audio
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-purple-500/20 mt-8 pt-8 text-center">
            <p className="text-slate-400">
              © 2024 Tripler's Audio Visual. All rights
              reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}