export interface Service {
  id: string;
  name: string;
  description: string;
  price?: string;
  duration?: string;
  popular?: boolean;
}

export interface ServiceCategory {
  id: string;
  title: string;
  description: string;
  iconName: string; // Will map to a Lucide icon
  image: string; // Path or URL to showcase image
  services: Service[];
}

export interface HighlightItem {
  title: string;
  description: string;
  iconName: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  source: string;
  date: string;
  serviceReceived: string;
}

export interface InquiryFormData {
  fullName: string;
  phoneNumber: string;
  selectedCategory: string;
  selectedService: string;
  preferredDate: string;
  preferredTime: string;
  notes: string;
  outstation: boolean;
}
