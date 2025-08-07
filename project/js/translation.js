// ملف الترجمة - translation.js

// تعريف قاموس الترجمة للموقع
const translations = {
  en: {
    // القائمة الرئيسية
    "Home": "Home",
    "About Us": "About Us",
    "Services": "Services",
    "Packages": "Packages",
    "Reviews": "Reviews",
    "Contact": "Contact",
    "العربية": "العربية", // Text for language switcher button if needed by a data-translate key
    "English": "English", // Text for language switcher button if needed by a data-translate key

    // قسم البطل (index.html)
    "Your cleanliness is our responsibility": "Your cleanliness is our responsibility",
    "Professional cleaning services across Qatar!": "Professional cleaning services across Qatar!",
    "Book Now": "Book Now",
    "Our Services": "Our Services",

    // قسم الخدمات (index.html, services.html, footer)
    "Our Cleaning Services": "Our Cleaning Services",
    "Professional cleaning solutions for all your needs": "Professional cleaning solutions for all your needs",
    "Home Cleaning": "Home Cleaning",
    "Professional cleaning for apartments and houses in Qatar": "Professional cleaning for apartments and houses in Qatar",
    "Learn More": "Learn More",
    "Office Cleaning": "Office Cleaning",
    "Keep your workspace spotless and professional": "Keep your workspace spotless and professional",
    "Villa & Palace Cleaning": "Villa & Palace Cleaning",
    "Comprehensive cleaning solutions for larger properties": "Comprehensive cleaning solutions for larger properties",
    "Sanitization Services": "Sanitization Services",
    "Professional disinfection and sanitization": "Professional disinfection and sanitization",
    "View All Services": "View All Services",

    // لماذا تختارنا (index.html)
    "Why Choose Us": "Why Choose Us",
    "We deliver quality and reliable cleaning services": "We deliver quality and reliable cleaning services",
    "Fast Response": "Fast Response",
    "We respond quickly to all cleaning requests": "We respond quickly to all cleaning requests",
    "Trained Staff": "Trained Staff",
    "Our professional team is well-trained and experienced": "Our professional team is well-trained and experienced",
    "Affordable Prices": "Affordable Prices",
    "Quality cleaning services at competitive prices": "Quality cleaning services at competitive prices",
    "Safe & Secure": "Safe & Secure",
    "We use eco-friendly products and ensure your security": "We use eco-friendly products and ensure your security",

    // تقييمات العملاء (index.html, reviews.html)
    "Customer Reviews": "Customer Reviews",
    "What our clients say about our services": "What our clients say about our services",
    "Read All Reviews": "Read All Reviews",
    "\"The cleaning team was professional and thorough. My apartment has never looked this clean before. Will definitely hire them again!\"": "\"The cleaning team was professional and thorough. My apartment has never looked this clean before. Will definitely hire them again!\"",
    "Mohammed Al Thani": "Mohammed Al Thani",
    "Doha, Qatar": "Doha, Qatar",
    "\"Excellent service! The cleaners arrived on time and did a fantastic job on our villa. The attention to detail was impressive.\"": "\"Excellent service! The cleaners arrived on time and did a fantastic job on our villa. The attention to detail was impressive.\"",
    "Sarah Johnson": "Sarah Johnson",
    "West Bay, Qatar": "West Bay, Qatar",
    "\"We've been using their office cleaning services for over a year now. Our workspace is always spotless, and their staff is courteous and professional.\"": "\"We've been using their office cleaning services for over a year now. Our workspace is always spotless, and their staff is courteous and professional.\"",
    "Ahmed Hassan": "Ahmed Hassan",
    "Lusail, Qatar": "Lusail, Qatar",


    // قسم الدعوة للعمل (index.html, about.html, services.html)
    "Ready for a Cleaner Space?": "Ready for a Cleaner Space?",
    "Book our professional cleaning services today": "Book our professional cleaning services today",
    "WhatsApp Us": "WhatsApp Us",

    // تذييل الصفحة (all pages)
    "Professional cleaning services across Qatar. We provide quality cleaning for homes, offices, villas, and more.": "Professional cleaning services across Qatar. We provide quality cleaning for homes, offices, villas, and more.",
    "Quick Links": "Quick Links",
    "Villa Cleaning": "Villa Cleaning",
    "Carpet Cleaning": "Carpet Cleaning",
    "Sanitization": "Sanitization",
    "Contact Us": "Contact Us",
    "Open:": "Open:",
    "All Rights Reserved.": "All Rights Reserved.",
    "Al Sadd, Doha, Qatar": "Al Sadd, Doha, Qatar",
    "Open: 7 AM - 10 PM": "Open: 7 AM - 10 PM",
    "WhatsApp": "WhatsApp",
    "© 2025 CleanQatar. All Rights Reserved.": "© 2025 CleanQatar. All Rights Reserved.",


    // صفحة About Us (about.html)
    "We Are CleanQatar": "We Are CleanQatar",
    "Your Trusted Cleaning Partner Since 2018": "Your Trusted Cleaning Partner Since 2018",
    "CleanQatar was founded with a simple mission: to provide exceptional cleaning services to homes and businesses across Qatar. What started as a small team of dedicated professionals has grown into one of the most trusted cleaning companies in the region.": "CleanQatar was founded with a simple mission: to provide exceptional cleaning services to homes and businesses across Qatar. What started as a small team of dedicated professionals has grown into one of the most trusted cleaning companies in the region.",
    "Our journey began when our founder recognized the need for reliable, high-quality cleaning services that prioritize customer satisfaction, environmental responsibility, and professional excellence.": "Our journey began when our founder recognized the need for reliable, high-quality cleaning services that prioritize customer satisfaction, environmental responsibility, and professional excellence.",
    "Today, we are proud to serve thousands of satisfied clients throughout Qatar, from private residences to large commercial complexes. Our dedicated team of trained professionals is committed to maintaining the highest standards of cleanliness and customer service.": "Today, we are proud to serve thousands of satisfied clients throughout Qatar, from private residences to large commercial complexes. Our dedicated team of trained professionals is committed to maintaining the highest standards of cleanliness and customer service.",
    "Our Mission": "Our Mission",
    "To deliver exceptional cleaning services that exceed client expectations, enhance living and working environments, and contribute to healthier spaces across Qatar.": "To deliver exceptional cleaning services that exceed client expectations, enhance living and working environments, and contribute to healthier spaces across Qatar.",
    "Our Vision": "Our Vision",
    "To become the premier cleaning service provider in Qatar, recognized for our commitment to excellence, innovation, and environmental responsibility.": "To become the premier cleaning service provider in Qatar, recognized for our commitment to excellence, innovation, and environmental responsibility.",
    "Our Values": "Our Values",
    "Integrity in all our dealings": "Integrity in all our dealings",
    "Excellence in service delivery": "Excellence in service delivery",
    "Respect for our clients and staff": "Respect for our clients and staff",
    "Environmental responsibility": "Environmental responsibility",
    "Continuous improvement": "Continuous improvement",
    "Our Professional Team": "Our Professional Team",
    "Meet the experts behind our exceptional services": "Meet the experts behind our exceptional services",
    "Ahmad Al Mansour": "Ahmad Al Mansour",
    "Founder & CEO": "Founder & CEO",
    "Fatima Al Sulaiti": "Fatima Al Sulaiti",
    "Operations Manager": "Operations Manager",
    "Mohammed Al-Thani": "Mohammed Al-Thani", // Note: Different from "Mohammed Al Thani" in reviews
    "Customer Relations": "Customer Relations",
    "Sara Al-Kuwari": "Sara Al-Kuwari",
    "Team Supervisor": "Team Supervisor",
    "Experience Our Professional Cleaning": "Experience Our Professional Cleaning",
    "Book our services today and see the difference": "Book our services today and see the difference",

    // صفحة الحجز (book.html)
    "Book Your Cleaning Service": "Book Your Cleaning Service",
    "Fill out the form below to request a service": "Fill out the form below to request a service",
    "Full Name *": "Full Name *",
    "Phone Number *": "Phone Number *",
    "Email": "Email",
    "Address *": "Address *",
    "Service Type *": "Service Type *",
    "Select a service": "Select a service",
    "Carpet & Upholstery Cleaning": "Carpet & Upholstery Cleaning",
    "Post-Construction Cleaning": "Post-Construction Cleaning",
    "Disinfection & Sanitization": "Disinfection & Sanitization",
    "Preferred Date *": "Preferred Date *",
    "Preferred Time *": "Preferred Time *",
    "Select time": "Select time",
    "Morning (8AM - 12PM)": "Morning (8AM - 12PM)",
    "Afternoon (12PM - 4PM)": "Afternoon (12PM - 4PM)",
    "Evening (4PM - 8PM)": "Evening (4PM - 8PM)",
    "Package (Optional)": "Package (Optional)",
    "Select a package": "Select a package",
    "Basic Home (3 hours)": "Basic Home (3 hours)",
    "Standard Home (Weekly)": "Standard Home (Weekly)",
    "Premium Home (Monthly)": "Premium Home (Monthly)",
    "Small Office": "Small Office",
    "Medium Office": "Medium Office",
    "Large Office": "Large Office",
    "Custom Package": "Custom Package",
    "Additional Notes": "Additional Notes",
    "Submit Request": "Submit Request",
    "How It Works": "How It Works",
    "Submit Your Request": "Submit Your Request",
    "Fill out the booking form with your details and service requirements.": "Fill out the booking form with your details and service requirements.",
    "Confirmation": "Confirmation",
    "We'll contact you to confirm your booking and discuss any specific requirements.": "We'll contact you to confirm your booking and discuss any specific requirements.",
    "Service Delivery": "Service Delivery",
    "Our professional team arrives at your location at the scheduled time.": "Our professional team arrives at your location at the scheduled time.",
    "Satisfaction Check": "Satisfaction Check",
    "We ensure your complete satisfaction with our service.": "We ensure your complete satisfaction with our service.",
    "Need Help?": "Need Help?",
    "If you need assistance with booking or have questions about our services, feel free to contact us directly.": "If you need assistance with booking or have questions about our services, feel free to contact us directly.",
    "Call Us": "Call Us",
    "What Our Customers Say": "What Our Customers Say", // Also in book.html testimonials
    "Don't just take our word for it": "Don't just take our word for it", // Also in book.html testimonials
    "\"Booking was simple and straightforward. The team arrived on time and did an excellent job cleaning our villa. Very impressed with the service!\"": "\"Booking was simple and straightforward. The team arrived on time and did an excellent job cleaning our villa. Very impressed with the service!\"",
    "Fatima Al-Sulaiti": "Fatima Al-Sulaiti", // Note: Different from "Fatima Al Sulaiti" in team
    "Al Waab, Qatar": "Al Waab, Qatar",
    "\"I've been using CleanQatar for my office space for over 6 months now. Their attention to detail and consistency is remarkable. Highly recommended!\"": "\"I've been using CleanQatar for my office space for over 6 months now. Their attention to detail and consistency is remarkable. Highly recommended!\"",
    "James Wilson": "James Wilson",
    "\"What I love most about CleanQatar is their flexibility. They accommodate my schedule and always deliver excellent results. Their booking system is also very convenient.\"": "\"What I love most about CleanQatar is their flexibility. They accommodate my schedule and always deliver excellent results. Their booking system is also very convenient.\"",
    "Mariam Al-Attiyah": "Mariam Al-Attiyah",
    "The Pearl, Qatar": "The Pearl, Qatar",
    "Booking Successful!": "Booking Successful!",
    "Thank you for your booking request. We'll contact you shortly to confirm the details.": "Thank you for your booking request. We'll contact you shortly to confirm the details.",
    "OK": "OK",


    // صفحة Contact Us (contact.html) - Already covered in previous update, re-verified
    "Our Location": "Our Location",
    "Al Sadd Street, Doha": "Al Sadd Street, Doha",
    "Qatar, 23401": "Qatar, 23401",
    "View on Map": "View on Map",
    "Call Now": "Call Now",
    "Email Address": "Email Address",
    "Send Email": "Send Email",
    "Working Hours": "Working Hours",
    "Monday - Saturday: 7 AM - 10 PM": "Monday - Saturday: 7 AM - 10 PM",
    "Sunday: 9 AM - 8 PM": "Sunday: 9 AM - 8 PM",
    "Book Service": "Book Service",
    "Get In Touch": "Get In Touch",
    "Send us a message and we'll get back to you": "Send us a message and we'll get back to you",
    "Your Name *": "Your Name *", // From contact form
    "Email *": "Email *", // From contact form
    "Subject": "Subject", // From contact form
    "Your Message *": "Your Message *", // From contact form
    "Send Message": "Send Message",
    "Connect With Us": "Connect With Us",
    "Follow us on social media to stay updated with our latest offers and cleaning tips.": "Follow us on social media to stay updated with our latest offers and cleaning tips.",
    "Frequently Asked Questions": "Frequently Asked Questions",
    "Find answers to common questions about our services": "Find answers to common questions about our services",
    "What areas in Qatar do you service?": "What areas in Qatar do you service?",
    "We provide cleaning services throughout Doha and the surrounding areas, including West Bay, The Pearl, Al Waab, Lusail, Al Sadd, and other locations across Qatar. If you're unsure if we service your area, please contact us.": "We provide cleaning services throughout Doha and the surrounding areas, including West Bay, The Pearl, Al Waab, Lusail, Al Sadd, and other locations across Qatar. If you're unsure if we service your area, please contact us.",
    "How far in advance should I book?": "How far in advance should I book?",
    "We recommend booking at least 48 hours in advance to ensure availability. However, we understand that cleaning needs can arise unexpectedly, so we do our best to accommodate last-minute requests when possible.": "We recommend booking at least 48 hours in advance to ensure availability. However, we understand that cleaning needs can arise unexpectedly, so we do our best to accommodate last-minute requests when possible.",
    "What cleaning products do you use?": "What cleaning products do you use?",
    "We use high-quality, eco-friendly cleaning products that are effective yet safe for your family, pets, and the environment. If you have specific product preferences or allergies, please let us know, and we'll be happy to accommodate your needs.": "We use high-quality, eco-friendly cleaning products that are effective yet safe for your family, pets, and the environment. If you have specific product preferences or allergies, please let us know, and we'll be happy to accommodate your needs.",
    "Do I need to be home during the cleaning?": "Do I need to be home during the cleaning?",
    "It's not necessary for you to be present during the cleaning, but you will need to arrange access for our team. Many clients provide a key or have a building security system that allows access. We ensure all our staff are thoroughly vetted and trustworthy.": "It's not necessary for you to be present during the cleaning, but you will need to arrange access for our team. Many clients provide a key or have a building security system that allows access. We ensure all our staff are thoroughly vetted and trustworthy.",
    "What forms of payment do you accept?": "What forms of payment do you accept?",
    "We accept various payment methods including cash, credit/debit cards, bank transfers, and mobile payment apps. For regular clients, we also offer monthly invoicing options.": "We accept various payment methods including cash, credit/debit cards, bank transfers, and mobile payment apps. For regular clients, we also offer monthly invoicing options.",
    "Message Sent!": "Message Sent!",
    "Thank you for contacting us. We'll respond to your inquiry as soon as possible.": "Thank you for contacting us. We'll respond to your inquiry as soon as possible.",

    // صفحة Packages (packages.html)
    "Packages & Pricing": "Packages & Pricing",
    "Transparent & Flexible Pricing": "Transparent & Flexible Pricing",
    "Choose the perfect package for your needs": "Choose the perfect package for your needs",
    "At CleanQatar, we offer competitive pricing and flexible packages to suit different needs and budgets. Our pricing is transparent with no hidden costs. Choose from our standard packages or contact us for a customized solution tailored to your specific requirements.": "At CleanQatar, we offer competitive pricing and flexible packages to suit different needs and budgets. Our pricing is transparent with no hidden costs. Choose from our standard packages or contact us for a customized solution tailored to your specific requirements.",
    "Residential": "Residential",
    "Commercial": "Commercial",
    "Specialized": "Specialized",
    "Basic Home": "Basic Home", // Package name
    "QAR": "QAR",
    "150": "150",
    "/ 3 hours": "/ 3 hours",
    "Dusting all accessible surfaces": "Dusting all accessible surfaces",
    "Vacuuming carpets and floors": "Vacuuming carpets and floors",
    "Bathroom cleaning": "Bathroom cleaning",
    "Kitchen cleaning": "Kitchen cleaning",
    "Making beds": "Making beds",
    "Window cleaning": "Window cleaning", // Also in Standard Home, Office, Post-Construction
    "Fridge cleaning": "Fridge cleaning",
    "Standard Home": "Standard Home", // Package name
    "500": "500",
    "/ week": "/ week",
    "All Basic features": "All Basic features",
    "Oven cleaning": "Oven cleaning",
    "Changing linens": "Changing linens",
    "Ironing (limited items)": "Ironing (limited items)",
    "Full deep cleaning": "Full deep cleaning",
    "Most Popular": "Most Popular", // Tag
    "Premium Home": "Premium Home", // Package name
    "1800": "1800",
    "/ month": "/ month",
    "All Standard features": "All Standard features",
    "Deep cleaning of all areas": "Deep cleaning of all areas",
    "Full ironing service": "Full ironing service",
    "Organizing closets": "Organizing closets",
    "Outside window cleaning": "Outside window cleaning",
    "Balcony/patio cleaning": "Balcony/patio cleaning",
    "Priority scheduling": "Priority scheduling",
    "Small Office": "Small Office", // Package name
    "600": "600",
    "Up to 100 sq.m. office space": "Up to 100 sq.m. office space",
    "Regular dusting and vacuuming": "Regular dusting and vacuuming",
    "Waste disposal": "Waste disposal",
    "Kitchen/pantry cleaning": "Kitchen/pantry cleaning",
    "Carpet shampooing": "Carpet shampooing", // Also in Large Office
    "Medium Office": "Medium Office", // Package name
    "1200": "1200",
    "100-300 sq.m. office space": "100-300 sq.m. office space",
    "All Small Office features": "All Small Office features",
    "Disinfection of high-touch areas": "Disinfection of high-touch areas",
    "Meeting room preparation": "Meeting room preparation",
    "Restroom supply restocking": "Restroom supply restocking",
    "Floor polishing": "Floor polishing", // Also in Large Office, Post-Construction
    "Large Office": "Large Office", // Package name
    "3000+": "3000+",
    "Over 300 sq.m. office space": "Over 300 sq.m. office space",
    "All Medium Office features": "All Medium Office features",
    "Furniture detailing": "Furniture detailing",
    "Weekend service available": "Weekend service available",
    "Custom cleaning schedule": "Custom cleaning schedule",
    "From 300": "From 300",
    "/ session": "/ session",
    "Hospital-grade disinfection": "Hospital-grade disinfection",
    "Treatment of high-touch surfaces": "Treatment of high-touch surfaces",
    "Electrostatic spraying": "Electrostatic spraying",
    "EPA-approved products": "EPA-approved products",
    "Odor elimination": "Odor elimination", // Also in Carpet & Upholstery
    "Carpet & Upholstery": "Carpet & Upholstery", // Package name
    "From 250": "From 250",
    "/ service": "/ service",
    "Deep carpet cleaning": "Deep carpet cleaning",
    "Upholstery refreshing": "Upholstery refreshing",
    "Stain removal": "Stain removal",
    "Odor treatment": "Odor treatment",
    "Fabric protection application": "Fabric protection application",
    "Post-Construction": "Post-Construction", // Package name
    "Custom": "Custom",
    "/ project": "/ project",
    "Construction debris removal": "Construction debris removal",
    "Fine dust cleaning": "Fine dust cleaning",
    "Surface detailing": "Surface detailing",
    "Window and glass cleaning": "Window and glass cleaning", // Repeated, general term
    "Floor treatment": "Floor treatment",
    "Final inspection": "Final inspection",
    "Get Quote": "Get Quote",
    "Special Offers": "Special Offers",
    "Take advantage of our limited-time deals": "Take advantage of our limited-time deals",
    "Save 15%": "Save 15%",
    "New Customer Discount": "New Customer Discount",
    "Get 15% off your first booking with us!": "Get 15% off your first booking with us!",
    "Use code:": "Use code:",
    "NEWCLEAN15": "NEWCLEAN15",
    "Save 20%": "Save 20%",
    "Compound Residents": "Compound Residents",
    "Special rates for compound and community residents": "Special rates for compound and community residents",
    "COMPOUND20": "COMPOUND20",
    "Free Service": "Free Service",
    "Loyalty Program": "Loyalty Program",
    "Book 10 services and get your 11th cleaning free!": "Book 10 services and get your 11th cleaning free!",
    "Automatically applied": "Automatically applied",
    "Need a Custom Solution?": "Need a Custom Solution?",
    "Get a personalized quote tailored to your specific needs": "Get a personalized quote tailored to your specific needs",
    "We understand that every space and situation is unique. If you don't see a package that fits your needs, or if you have special requirements, our team is ready to create a customized cleaning solution just for you.": "We understand that every space and situation is unique. If you don't see a package that fits your needs, or if you have special requirements, our team is ready to create a customized cleaning solution just for you.",
    "Request Custom Quote": "Request Custom Quote",

    // صفحة Reviews (reviews.html)
    "What Our Customers Think": "What Our Customers Think",
    "Based on over 500 verified client reviews": "Based on over 500 verified client reviews",
    "4.9": "4.9",
    "Average Rating": "Average Rating",
    "98%": "98%", // Number with %
    "Customer Satisfaction": "Customer Satisfaction",
    "500+": "500+", // Number with +
    "Verified Reviews": "Verified Reviews",
    "Filter Reviews:": "Filter Reviews:",
    "All Reviews": "All Reviews", // Filter button
    // "Home Cleaning" - already defined
    // "Office Cleaning" - already defined
    // "Villa Cleaning" - already defined
    "Other Services": "Other Services", // Filter button
    "Ahmed Al-Mana": "Ahmed Al-Mana",
    "Al Rayyan, Qatar": "Al Rayyan, Qatar",
    "June 15, 2025": "June 15, 2025",
    "\"I've tried several cleaning services in Doha, but CleanQatar is by far the best. The team was punctual, professional, and thorough. My apartment has never been this clean! Their attention to detail is impressive, and they were respectful of my space and belongings. I've already booked my next cleaning session.\"": "\"I've tried several cleaning services in Doha, but CleanQatar is by far the best. The team was punctual, professional, and thorough. My apartment has never been this clean! Their attention to detail is impressive, and they were respectful of my space and belongings. I've already booked my next cleaning session.\"",
    "Service: Home Cleaning": "Service: Home Cleaning",
    "Sarah Thompson": "Sarah Thompson",
    "May 28, 2025": "May 28, 2025",
    "\"As a business owner, maintaining a clean office is essential. CleanQatar has been our cleaning service provider for the past six months, and they have exceeded our expectations. Their team is reliable, efficient, and thorough. Our employees appreciate coming to a clean workspace every day. Highly recommended for any business in Doha!\"": "\"As a business owner, maintaining a clean office is essential. CleanQatar has been our cleaning service provider for the past six months, and they have exceeded our expectations. Their team is reliable, efficient, and thorough. Our employees appreciate coming to a clean workspace every day. Highly recommended for any business in Doha!\"",
    "Service: Office Cleaning": "Service: Office Cleaning",
    // "Mohammed Al-Thani" - already defined
    "June 10, 2025": "June 10, 2025",
    "\"Having a large villa with multiple rooms and outdoor spaces makes cleaning challenging. The team from CleanQatar was exceptional in handling this task. They were organized, methodical, and left no corner untouched. From the marble floors to the chandeliers, everything was spotless. The team was also very polite and professional. I've signed up for their monthly package.\"": "\"Having a large villa with multiple rooms and outdoor spaces makes cleaning challenging. The team from CleanQatar was exceptional in handling this task. They were organized, methodical, and left no corner untouched. From the marble floors to the chandeliers, everything was spotless. The team was also very polite and professional. I've signed up for their monthly package.\"",
    "Service: Villa Cleaning": "Service: Villa Cleaning",
    "Fatima Al-Kuwari": "Fatima Al-Kuwari",
    "May 30, 2025": "May 30, 2025",
    "\"I hired CleanQatar for carpet and upholstery cleaning in my home. My carpets had several tough stains that I thought were permanent, but their team managed to remove them all! The upholstery looks and smells fresh. The team was knowledgeable about different fabric types and used appropriate cleaning methods. Very satisfied with the results.\"": "\"I hired CleanQatar for carpet and upholstery cleaning in my home. My carpets had several tough stains that I thought were permanent, but their team managed to remove them all! The upholstery looks and smells fresh. The team was knowledgeable about different fabric types and used appropriate cleaning methods. Very satisfied with the results.\"",
    "Service: Carpet & Upholstery Cleaning": "Service: Carpet & Upholstery Cleaning",
    "John Carter": "John Carter",
    "Al Sadd, Qatar": "Al Sadd, Qatar",
    "June 5, 2025": "June 5, 2025",
    "\"As an expatriate living in Doha, finding reliable home services was a challenge until I discovered CleanQatar. Their booking process is straightforward, and the cleaning team was fantastic. They were thorough with their work and even helped rearrange furniture afterward. The pricing is reasonable for the quality of service provided.\"": "\"As an expatriate living in Doha, finding reliable home services was a challenge until I discovered CleanQatar. Their booking process is straightforward, and the cleaning team was fantastic. They were thorough with their work and even helped rearrange furniture afterward. The pricing is reasonable for the quality of service provided.\"",
    "Abdulrahman Al-Jaber": "Abdulrahman Al-Jaber",
    "May 22, 2025": "May 22, 2025",
    "\"We contracted CleanQatar for our commercial office space. The team is consistently reliable and maintains high standards. Our reception area, meeting rooms, and employee workspaces are always presentable for clients and comfortable for staff. The only reason for 4 stars instead of 5 is that occasionally some areas behind furniture are missed, but when pointed out, they immediately address it.\"": "\"We contracted CleanQatar for our commercial office space. The team is consistently reliable and maintains high standards. Our reception area, meeting rooms, and employee workspaces are always presentable for clients and comfortable for staff. The only reason for 4 stars instead of 5 is that occasionally some areas behind furniture are missed, but when pointed out, they immediately address it.\"",
    "Share Your Experience": "Share Your Experience",
    "Your feedback helps us improve our services": "Your feedback helps us improve our services",
    "Service Type *": "Service Type *", // Review form label, same as booking
    "Location": "Location", // Review form label
    "e.g., Doha, West Bay, etc.": "e.g., Doha, West Bay, etc.", // Placeholder
    "Your Rating *": "Your Rating *",
    "Add Photos (Optional)": "Add Photos (Optional)",
    "Add Photos": "Add Photos", // Button text
    "You can add up to 3 photos": "You can add up to 3 photos",
    "Submit Review": "Submit Review",
    "Review Submitted!": "Review Submitted!",
    "Thank you for sharing your experience. Your review will be visible after moderation.": "Thank you for sharing your experience. Your review will be visible after moderation.",

    // صفحة Services (services.html)
    "Professional Cleaning Services in Qatar": "Professional Cleaning Services in Qatar",
    "Comprehensive solutions for all your cleaning needs": "Comprehensive solutions for all your cleaning needs", // Slightly different from index.html
    "At CleanQatar, we offer a wide range of professional cleaning services tailored to meet the unique needs of our clients. Whether you need residential cleaning, commercial solutions, or specialized services, our trained professionals deliver exceptional results using the latest equipment and eco-friendly products.": "At CleanQatar, we offer a wide range of professional cleaning services tailored to meet the unique needs of our clients. Whether you need residential cleaning, commercial solutions, or specialized services, our trained professionals deliver exceptional results using the latest equipment and eco-friendly products.",
    "Our comprehensive home cleaning service covers everything from dusting and vacuuming to kitchen and bathroom sanitization. We ensure every corner of your home is spotless and fresh.": "Our comprehensive home cleaning service covers everything from dusting and vacuuming to kitchen and bathroom sanitization. We ensure every corner of your home is spotless and fresh.",
    "Deep cleaning of all rooms": "Deep cleaning of all rooms",
    "Kitchen and bathroom sanitization": "Kitchen and bathroom sanitization",
    "Floor cleaning and mopping": "Floor cleaning and mopping",
    "Dusting of furniture and fixtures": "Dusting of furniture and fixtures",
    "Book This Service": "Book This Service",
    "Office & Commercial Cleaning": "Office & Commercial Cleaning",
    "Keep your workplace spotless and create a professional environment for your employees and clients. Our office cleaning services are designed to minimize disruption to your business while ensuring the highest standards of cleanliness.": "Keep your workplace spotless and create a professional environment for your employees and clients. Our office cleaning services are designed to minimize disruption to your business while ensuring the highest standards of cleanliness.",
    "Reception and common areas cleaning": "Reception and common areas cleaning",
    "Workstation and desk sanitization": "Workstation and desk sanitization",
    "Restroom cleaning and restocking": "Restroom cleaning and restocking",
    "Break room and kitchen cleaning": "Break room and kitchen cleaning",
    "Floor maintenance": "Floor maintenance",
    "Our specialized villa and palace cleaning service addresses the unique needs of larger residences. We provide comprehensive cleaning solutions that ensure every room and outdoor space in your property is immaculate.": "Our specialized villa and palace cleaning service addresses the unique needs of larger residences. We provide comprehensive cleaning solutions that ensure every room and outdoor space in your property is immaculate.",
    "Complete interior cleaning": "Complete interior cleaning",
    "Garden and patio area cleaning": "Garden and patio area cleaning",
    "Swimming pool area maintenance": "Swimming pool area maintenance",
    "Marble and natural stone care": "Marble and natural stone care",
    "Chandelier and lighting fixture cleaning": "Chandelier and lighting fixture cleaning",
    "Revive your carpets, rugs, and upholstery with our specialized cleaning service. We use professional equipment and safe cleaning agents to remove dirt, stains, and allergens while preserving the fabric quality.": "Revive your carpets, rugs, and upholstery with our specialized cleaning service. We use professional equipment and safe cleaning agents to remove dirt, stains, and allergens while preserving the fabric quality.",
    "Deep carpet cleaning and stain removal": "Deep carpet cleaning and stain removal",
    "Rug washing and restoration": "Rug washing and restoration",
    "Upholstery cleaning for furniture": "Upholstery cleaning for furniture",
    "Allergen removal": "Allergen removal",
    "After your construction or renovation project is complete, our team will handle the challenging task of post-construction cleaning to make your space move-in ready and spotless.": "After your construction or renovation project is complete, our team will handle the challenging task of post-construction cleaning to make your space move-in ready and spotless.",
    "Removal of construction debris": "Removal of construction debris",
    "Dust removal from all surfaces": "Dust removal from all surfaces",
    "Cleaning of fixtures and fittings": "Cleaning of fixtures and fittings",
    "Our professional disinfection and sanitization services use hospital-grade products to eliminate viruses, bacteria, and other pathogens from your home or office, creating a healthier environment.": "Our professional disinfection and sanitization services use hospital-grade products to eliminate viruses, bacteria, and other pathogens from your home or office, creating a healthier environment.",
    "Surface disinfection": "Surface disinfection",
    "Air purification": "Air purification",
    "High-touch point sanitization": "High-touch point sanitization",
    "Antimicrobial treatments": "Antimicrobial treatments",
    "Regular sanitization programs": "Regular sanitization programs",
    "Ready to Experience our Services?": "Ready to Experience our Services?"
  },
  ar: {
    // القائمة الرئيسية
    "Home": "الرئيسية",
    "About Us": "من نحن",
    "Services": "خدماتنا",
    "Packages": "الباقات",
    "Reviews": "آراء العملاء",
    "Contact": "اتصل بنا",
    "العربية": "English",
    "English": "العربية",

    // قسم البطل (index.html)
    "Your cleanliness is our responsibility": "نظافتك مسؤوليتنا",
    "Professional cleaning services across Qatar!": "خدمات تنظيف احترافية في جميع أنحاء قطر!",
    "Book Now": "احجز الآن",
    "Our Services": "خدماتنا",

    // قسم الخدمات (index.html, services.html, footer)
    "Our Cleaning Services": "خدمات التنظيف",
    "Professional cleaning solutions for all your needs": "حلول تنظيف احترافية لجميع احتياجاتك",
    "Home Cleaning": "تنظيف المنازل",
    "Professional cleaning for apartments and houses in Qatar": "تنظيف احترافي للشقق والمنازل في قطر",
    "Learn More": "اعرف المزيد",
    "Office Cleaning": "تنظيف المكاتب",
    "Keep your workspace spotless and professional": "حافظ على مكان عملك نظيفًا واحترافيًا",
    "Villa & Palace Cleaning": "تنظيف الفلل والقصور",
    "Comprehensive cleaning solutions for larger properties": "حلول تنظيف شاملة للعقارات الكبيرة",
    "Sanitization Services": "خدمات التعقيم",
    "Professional disinfection and sanitization": "تطهير وتعقيم احترافي",
    "View All Services": "عرض جميع الخدمات",

    // لماذا تختارنا (index.html)
    "Why Choose Us": "لماذا تختارنا",
    "We deliver quality and reliable cleaning services": "نقدم خدمات تنظيف عالية الجودة وموثوقة",
    "Fast Response": "استجابة سريعة",
    "We respond quickly to all cleaning requests": "نستجيب بسرعة لجميع طلبات التنظيف",
    "Trained Staff": "فريق مدرب",
    "Our professional team is well-trained and experienced": "فريقنا المحترف مدرب جيدًا وذو خبرة",
    "Affordable Prices": "أسعار معقولة",
    "Quality cleaning services at competitive prices": "خدمات تنظيف عالية الجودة بأسعار تنافسية",
    "Safe & Secure": "آمن ومضمون",
    "We use eco-friendly products and ensure your security": "نستخدم منتجات صديقة للبيئة ونضمن أمانك",

    // تقييمات العملاء (index.html, reviews.html)
    "Customer Reviews": "آراء العملاء",
    "What our clients say about our services": "ماذا يقول عملاؤنا عن خدماتنا",
    "Read All Reviews": "قراءة جميع التقييمات",
    "\"The cleaning team was professional and thorough. My apartment has never looked this clean before. Will definitely hire them again!\"": "\"فريق التنظيف كان محترفًا ودقيقًا. شقتي لم تبدُ بهذه النظافة من قبل. بالتأكيد سأستأجرهم مرة أخرى!\"",
    "Mohammed Al Thani": "محمد آل ثاني",
    "Doha, Qatar": "الدوحة، قطر",
    "\"Excellent service! The cleaners arrived on time and did a fantastic job on our villa. The attention to detail was impressive.\"": "\"خدمة ممتازة! وصل عمال النظافة في الوقت المحدد وقاموا بعمل رائع في الفيلا الخاصة بنا. كان الاهتمام بالتفاصيل مثيرًا للإعجاب.\"",
    "Sarah Johnson": "سارة جونسون",
    "West Bay, Qatar": "الخليج الغربي، قطر",
    "\"We've been using their office cleaning services for over a year now. Our workspace is always spotless, and their staff is courteous and professional.\"": "\"نحن نستخدم خدمات تنظيف المكاتب الخاصة بهم منذ أكثر من عام حتى الآن. مساحة عملنا دائمًا نظيفة، وموظفوهم مهذبون ومحترفون.\"",
    "Ahmed Hassan": "أحمد حسن",
    "Lusail, Qatar": "لوسيل، قطر",

    // قسم الدعوة للعمل (index.html, about.html, services.html)
    "Ready for a Cleaner Space?": "مستعد لمساحة أكثر نظافة؟",
    "Book our professional cleaning services today": "احجز خدمات التنظيف الاحترافية اليوم",
    "WhatsApp Us": "راسلنا واتساب",

    // تذييل الصفحة (all pages)
    "Professional cleaning services across Qatar. We provide quality cleaning for homes, offices, villas, and more.": "خدمات تنظيف احترافية في جميع أنحاء قطر. نقدم تنظيفًا عالي الجودة للمنازل والمكاتب والفلل والمزيد.",
    "Quick Links": "روابط سريعة",
    "Villa Cleaning": "تنظيف الفلل",
    "Carpet Cleaning": "تنظيف السجاد",
    "Sanitization": "التعقيم",
    "Contact Us": "اتصل بنا",
    "Open:": "مفتوح:",
    "All Rights Reserved.": "جميع الحقوق محفوظة.",
    "Al Sadd, Doha, Qatar": "السد، الدوحة، قطر",
    "Open: 7 AM - 10 PM": "مفتوح: 7 صباحًا - 10 مساءً",
    "WhatsApp": "واتساب",
    "© 2025 CleanQatar. All Rights Reserved.": "© 2025 كلين قطر. جميع الحقوق محفوظة.",

    // صفحة About Us (about.html)
    "We Are CleanQatar": "نحن كلين قطر",
    "Your Trusted Cleaning Partner Since 2018": "شريكك الموثوق في التنظيف منذ 2018",
    "CleanQatar was founded with a simple mission: to provide exceptional cleaning services to homes and businesses across Qatar. What started as a small team of dedicated professionals has grown into one of the most trusted cleaning companies in the region.": "تأسست كلين قطر بمهمة بسيطة: تقديم خدمات تنظيف استثنائية للمنازل والشركات في جميع أنحاء قطر. ما بدأ كفريق صغير من المحترفين المتفانين نما ليصبح واحدة من أكثر شركات التنظيف موثوقية في المنطقة.",
    "Our journey began when our founder recognized the need for reliable, high-quality cleaning services that prioritize customer satisfaction, environmental responsibility, and professional excellence.": "بدأت رحلتنا عندما أدرك مؤسسنا الحاجة إلى خدمات تنظيف موثوقة وعالية الجودة تعطي الأولوية لرضا العملاء والمسؤولية البيئية والتميز المهني.",
    "Today, we are proud to serve thousands of satisfied clients throughout Qatar, from private residences to large commercial complexes. Our dedicated team of trained professionals is committed to maintaining the highest standards of cleanliness and customer service.": "نفخر اليوم بخدمة آلاف العملاء الراضين في جميع أنحاء قطر، من المساكن الخاصة إلى المجمعات التجارية الكبيرة. فريقنا المتخصص من المحترفين المدربين ملتزم بالحفاظ على أعلى معايير النظافة وخدمة العملاء.",
    "Our Mission": "مهمتنا",
    "To deliver exceptional cleaning services that exceed client expectations, enhance living and working environments, and contribute to healthier spaces across Qatar.": "تقديم خدمات تنظيف استثنائية تفوق توقعات العملاء، وتعزز بيئات المعيشة والعمل، وتساهم في توفير مساحات أكثر صحة في جميع أنحاء قطر.",
    "Our Vision": "رؤيتنا",
    "To become the premier cleaning service provider in Qatar, recognized for our commitment to excellence, innovation, and environmental responsibility.": "أن نصبح مزود خدمات التنظيف الرائد في قطر، معروفين بالتزامنا بالتميز والابتكار والمسؤولية البيئية.",
    "Our Values": "قيمنا",
    "Integrity in all our dealings": "النزاهة في جميع تعاملاتنا",
    "Excellence in service delivery": "التميز في تقديم الخدمة",
    "Respect for our clients and staff": "احترام عملائنا وموظفينا",
    "Environmental responsibility": "المسؤولية البيئية",
    "Continuous improvement": "التحسين المستمر",
    "Our Professional Team": "فريقنا المحترف",
    "Meet the experts behind our exceptional services": "تعرف على الخبراء وراء خدماتنا الاستثنائية",
    "Ahmad Al Mansour": "أحمد المنصور",
    "Founder & CEO": "المؤسس والرئيس التنفيذي",
    "Fatima Al Sulaiti": "فاطمة السليطي",
    "Operations Manager": "مدير العمليات",
    "Mohammed Al-Thani": "محمد آل ثاني",
    "Customer Relations": "علاقات العملاء",
    "Sara Al-Kuwari": "سارة الكواري",
    "Team Supervisor": "مشرف الفريق",
    "Experience Our Professional Cleaning": "جرب خدمات التنظيف الاحترافية",
    "Book our services today and see the difference": "احجز خدماتنا اليوم واكتشف الفرق",

    // صفحة الحجز (book.html)
    "Book Your Cleaning Service": "احجز خدمة التنظيف",
    "Fill out the form below to request a service": "املأ النموذج أدناه لطلب الخدمة",
    "Full Name *": "الاسم الكامل *",
    "Phone Number *": "رقم الهاتف *",
    "Email": "البريد الإلكتروني",
    "Address *": "العنوان *",
    "Service Type *": "نوع الخدمة *",
    "Select a service": "اختر خدمة",
    "Carpet & Upholstery Cleaning": "تنظيف السجاد والمفروشات",
    "Post-Construction Cleaning": "تنظيف ما بعد البناء",
    "Disinfection & Sanitization": "التطهير والتعقيم",
    "Preferred Date *": "التاريخ المفضل *",
    "Preferred Time *": "الوقت المفضل *",
    "Select time": "اختر الوقت",
    "Morning (8AM - 12PM)": "صباحًا (8 ص - 12 م)",
    "Afternoon (12PM - 4PM)": "ظهرًا (12 م - 4 م)",
    "Evening (4PM - 8PM)": "مساءً (4 م - 8 م)",
    "Package (Optional)": "الباقة (اختياري)",
    "Select a package": "اختر باقة",
    "Basic Home (3 hours)": "المنزل الأساسي (3 ساعات)",
    "Standard Home (Weekly)": "المنزل القياسي (أسبوعي)",
    "Premium Home (Monthly)": "المنزل المتميز (شهري)",
    "Small Office": "مكتب صغير",
    "Medium Office": "مكتب متوسط",
    "Large Office": "مكتب كبير",
    "Custom Package": "باقة مخصصة",
    "Additional Notes": "ملاحظات إضافية",
    "Submit Request": "إرسال الطلب",
    "How It Works": "كيف تعمل الخدمة",
    "Submit Your Request": "قدّم طلبك",
    "Fill out the booking form with your details and service requirements.": "املأ نموذج الحجز بالتفاصيل ومتطلبات الخدمة الخاصة بك.",
    "Confirmation": "التأكيد",
    "We'll contact you to confirm your booking and discuss any specific requirements.": "سنتصل بك لتأكيد حجزك ومناقشة أي متطلبات محددة.",
    "Service Delivery": "تقديم الخدمة",
    "Our professional team arrives at your location at the scheduled time.": "يصل فريقنا المحترف إلى موقعك في الوقت المحدد.",
    "Satisfaction Check": "فحص الرضا",
    "We ensure your complete satisfaction with our service.": "نحرص على رضاك التام عن خدمتنا.",
    "Need Help?": "بحاجة إلى مساعدة؟",
    "If you need assistance with booking or have questions about our services, feel free to contact us directly.": "إذا كنت بحاجة إلى مساعدة في الحجز أو لديك أسئلة حول خدماتنا، فلا تتردد في الاتصال بنا مباشرة.",
    "Call Us": "اتصل بنا",
    "What Our Customers Say": "ماذا يقول عملاؤنا",
    "Don't just take our word for it": "لا تأخذ كلمتنا فقط",
    "\"Booking was simple and straightforward. The team arrived on time and did an excellent job cleaning our villa. Very impressed with the service!\"": "\"كان الحجز بسيطًا ومباشرًا. وصل الفريق في الوقت المحدد وقام بعمل ممتاز في تنظيف الفيلا الخاصة بنا. معجب جدًا بالخدمة!\"",
    "Fatima Al-Sulaiti": "فاطمة السليطي",
    "Al Waab, Qatar": "الوعب، قطر",
    "\"I've been using CleanQatar for my office space for over 6 months now. Their attention to detail and consistency is remarkable. Highly recommended!\"": "\"أستخدم كلين قطر لمساحة مكتبي منذ أكثر من 6 أشهر. اهتمامهم بالتفاصيل وثباتهم رائع. موصى به للغاية!\"",
    "James Wilson": "جيمس ويلسون",
    "\"What I love most about CleanQatar is their flexibility. They accommodate my schedule and always deliver excellent results. Their booking system is also very convenient.\"": "\"أكثر ما أحبه في كلين قطر هو مرونتهم. إنهم يستوعبون جدول أعمالي ويقدمون دائمًا نتائج ممتازة. نظام الحجز الخاص بهم مناسب جدًا أيضًا.\"",
    "Mariam Al-Attiyah": "مريم العطية",
    "The Pearl, Qatar": "اللؤلؤة، قطر",
    "Booking Successful!": "تم الحجز بنجاح!",
    "Thank you for your booking request. We'll contact you shortly to confirm the details.": "شكرًا لطلب الحجز الخاص بك. سنتصل بك قريبًا لتأكيد التفاصيل.",
    "OK": "موافق",

    // صفحة Contact Us (contact.html)
    "Our Location": "موقعنا",
    "Al Sadd Street, Doha": "شارع السد، الدوحة",
    "Qatar, 23401": "قطر، 23401",
    "View on Map": "عرض على الخريطة",
    "Call Now": "اتصل الآن",
    "Email Address": "البريد الإلكتروني",
    "Send Email": "أرسل بريدًا إلكترونيًا",
    "Working Hours": "ساعات العمل",
    "Monday - Saturday: 7 AM - 10 PM": "الاثنين - السبت: 7 صباحًا - 10 مساءً",
    "Sunday: 9 AM - 8 PM": "الأحد: 9 صباحًا - 8 مساءً",
    "Book Service": "احجز خدمة",
    "Get In Touch": "تواصل معنا",
    "Send us a message and we'll get back to you": "أرسل لنا رسالة وسنرد عليك",
    "Your Name *": "اسمك *",
    "Email *": "البريد الإلكتروني *",
    "Subject": "الموضوع",
    "Your Message *": "رسالتك *",
    "Send Message": "إرسال الرسالة",
    "Connect With Us": "تواصل معنا",
    "Follow us on social media to stay updated with our latest offers and cleaning tips.": "تابعنا على وسائل التواصل الاجتماعي لتبقى على اطلاع دائم بأحدث عروضنا ونصائح التنظيف.",
    "Frequently Asked Questions": "الأسئلة الشائعة",
    "Find answers to common questions about our services": "ابحث عن إجابات للأسئلة الشائعة حول خدماتنا",
    "What areas in Qatar do you service?": "ما هي المناطق التي تخدمونها في قطر؟",
    "We provide cleaning services throughout Doha and the surrounding areas, including West Bay, The Pearl, Al Waab, Lusail, Al Sadd, and other locations across Qatar. If you're unsure if we service your area, please contact us.": "نقدم خدمات التنظيف في جميع أنحاء الدوحة والمناطق المحيطة بها، بما في ذلك الخليج الغربي، اللؤلؤة، الوعب، لوسيل، السد، ومواقع أخرى في جميع أنحاء قطر. إذا لم تكن متأكدًا مما إذا كنا نخدم منطقتك، فيرجى الاتصال بنا.",
    "How far in advance should I book?": "كم من الوقت مقدمًا يجب أن أحجز؟",
    "We recommend booking at least 48 hours in advance to ensure availability. However, we understand that cleaning needs can arise unexpectedly, so we do our best to accommodate last-minute requests when possible.": "نوصي بالحجز قبل 48 ساعة على الأقل لضمان التوفر. ومع ذلك، فإننا نتفهم أن احتياجات التنظيف يمكن أن تنشأ بشكل غير متوقع، لذلك نبذل قصارى جهدنا لتلبية طلبات اللحظات الأخيرة عندما يكون ذلك ممكنًا.",
    "What cleaning products do you use?": "ما هي منتجات التنظيف التي تستخدمونها؟",
    "We use high-quality, eco-friendly cleaning products that are effective yet safe for your family, pets, and the environment. If you have specific product preferences or allergies, please let us know, and we'll be happy to accommodate your needs.": "نستخدم منتجات تنظيف عالية الجودة وصديقة للبيئة فعالة وآمنة لعائلتك وحيواناتك الأليفة والبيئة. إذا كانت لديك تفضيلات معينة للمنتجات أو حساسيات، فيرجى إخبارنا، وسنكون سعداء بتلبية احتياجاتك.",
    "Do I need to be home during the cleaning?": "هل يجب أن أكون في المنزل أثناء التنظيف؟",
    "It's not necessary for you to be present during the cleaning, but you will need to arrange access for our team. Many clients provide a key or have a building security system that allows access. We ensure all our staff are thoroughly vetted and trustworthy.": "ليس من الضروري أن تكون حاضرًا أثناء التنظيف، ولكن ستحتاج إلى ترتيب وصول فريقنا. يقدم العديد من العملاء مفتاحًا أو لديهم نظام أمان للمبنى يسمح بالوصول. نحن نضمن أن جميع موظفينا يتم فحصهم بدقة وجديرون بالثقة.",
    "What forms of payment do you accept?": "ما هي طرق الدفع التي تقبلونها؟",
    "We accept various payment methods including cash, credit/debit cards, bank transfers, and mobile payment apps. For regular clients, we also offer monthly invoicing options.": "نقبل طرق دفع متنوعة بما في ذلك النقد وبطاقات الائتمان / الخصم والتحويلات المصرفية وتطبيقات الدفع عبر الهاتف المحمول. للعملاء المنتظمين، نقدم أيضًا خيارات الفواتير الشهرية.",
    "Message Sent!": "تم إرسال الرسالة!",
    "Thank you for contacting us. We'll respond to your inquiry as soon as possible.": "شكرًا لتواصلك معنا. سنرد على استفسارك في أقرب وقت ممكن.",

    // صفحة Packages (packages.html)
    "Packages & Pricing": "الباقات والأسعار",
    "Transparent & Flexible Pricing": "أسعار شفافة ومرنة",
    "Choose the perfect package for your needs": "اختر الباقة المثالية لاحتياجاتك",
    "At CleanQatar, we offer competitive pricing and flexible packages to suit different needs and budgets. Our pricing is transparent with no hidden costs. Choose from our standard packages or contact us for a customized solution tailored to your specific requirements.": "في كلين قطر، نقدم أسعارًا تنافسية وباقات مرنة لتناسب مختلف الاحتياجات والميزانيات. أسعارنا شفافة بدون تكاليف خفية. اختر من باقاتنا القياسية أو اتصل بنا للحصول على حل مخصص مصمم خصيصًا لمتطلباتك المحددة.",
    "Residential": "سكني",
    "Commercial": "تجاري",
    "Specialized": "متخصص",
    "Basic Home": "المنزل الأساسي",
    "QAR": "ر.ق",
    "150": "150",
    "/ 3 hours": "/ 3 ساعات",
    "Dusting all accessible surfaces": "إزالة الغبار عن جميع الأسطح التي يمكن الوصول إليها",
    "Vacuuming carpets and floors": "تنظيف السجاد والأرضيات بالمكنسة الكهربائية",
    "Bathroom cleaning": "تنظيف الحمام",
    "Kitchen cleaning": "تنظيف المطبخ",
    "Making beds": "ترتيب الأسرة",
    "Window cleaning": "تنظيف النوافذ",
    "Fridge cleaning": "تنظيف الثلاجة",
    "Standard Home": "المنزل القياسي",
    "500": "500",
    "/ week": "/ أسبوع",
    "All Basic features": "جميع ميزات الباقة الأساسية",
    "Oven cleaning": "تنظيف الفرن",
    "Changing linens": "تغيير البياضات",
    "Ironing (limited items)": "كي الملابس (قطع محدودة)",
    "Full deep cleaning": "تنظيف عميق كامل",
    "Most Popular": "الأكثر شيوعًا",
    "Premium Home": "المنزل المتميز",
    "1800": "1800",
    "/ month": "/ شهر",
    "All Standard features": "جميع ميزات الباقة القياسية",
    "Deep cleaning of all areas": "تنظيف عميق لجميع المناطق",
    "Full ironing service": "خدمة كي كاملة",
    "Organizing closets": "تنظيم الخزائن",
    "Outside window cleaning": "تنظيف النوافذ الخارجية",
    "Balcony/patio cleaning": "تنظيف الشرفة/الفناء",
    "Priority scheduling": "أولوية الجدولة",
    "Small Office": "مكتب صغير",
    "600": "600",
    "Up to 100 sq.m. office space": "مساحة مكتب تصل إلى 100 متر مربع",
    "Regular dusting and vacuuming": "إزالة الغبار والتنظيف بالمكنسة بانتظام",
    "Waste disposal": "التخلص من النفايات",
    "Kitchen/pantry cleaning": "تنظيف المطبخ/حجرة المؤن",
    "Carpet shampooing": "غسيل السجاد بالشامبو",
    "Medium Office": "مكتب متوسط",
    "1200": "1200",
    "100-300 sq.m. office space": "مساحة مكتب 100-300 متر مربع",
    "All Small Office features": "جميع ميزات المكتب الصغير",
    "Disinfection of high-touch areas": "تطهير المناطق عالية اللمس",
    "Meeting room preparation": "تجهيز غرفة الاجتماعات",
    "Restroom supply restocking": "إعادة تعبئة مستلزمات الحمامات",
    "Floor polishing": "تلميع الأرضيات",
    "Large Office": "مكتب كبير",
    "3000+": "+3000",
    "Over 300 sq.m. office space": "مساحة مكتب تزيد عن 300 متر مربع",
    "All Medium Office features": "جميع ميزات المكتب المتوسط",
    "Furniture detailing": "تنظيف الأثاث بالتفصيل",
    "Weekend service available": "خدمة متاحة في عطلة نهاية الأسبوع",
    "Custom cleaning schedule": "جدول تنظيف مخصص",
    "From 300": "ابتداءً من 300",
    "/ session": "/ جلسة",
    "Hospital-grade disinfection": "تطهير بدرجة المستشفيات",
    "Treatment of high-touch surfaces": "معالجة الأسطح عالية اللمس",
    "Electrostatic spraying": "رش إلكتروستاتيكي",
    "EPA-approved products": "منتجات معتمدة من وكالة حماية البيئة",
    "Odor elimination": "إزالة الروائح الكريهة",
    "Carpet & Upholstery": "السجاد والمفروشات",
    "From 250": "ابتداءً من 250",
    "/ service": "/ خدمة",
    "Deep carpet cleaning": "تنظيف عميق للسجاد",
    "Upholstery refreshing": "تجديد المفروشات",
    "Stain removal": "إزالة البقع",
    "Odor treatment": "معالجة الروائح",
    "Fabric protection application": "تطبيق حماية النسيج",
    "Post-Construction": "ما بعد البناء",
    "Custom": "مخصص",
    "/ project": "/ مشروع",
    "Construction debris removal": "إزالة مخلفات البناء",
    "Fine dust cleaning": "تنظيف الغبار الناعم",
    "Surface detailing": "تنظيف الأسطح بالتفصيل",
    "Window and glass cleaning": "تنظيف النوافذ والزجاج",
    "Floor treatment": "معالجة الأرضيات",
    "Final inspection": "فحص نهائي",
    "Get Quote": "احصل على عرض سعر",
    "Special Offers": "عروض خاصة",
    "Take advantage of our limited-time deals": "استفد من عروضنا محدودة الوقت",
    "Save 15%": "خصم 15%",
    "New Customer Discount": "خصم العميل الجديد",
    "Get 15% off your first booking with us!": "احصل على خصم 15% على حجزك الأول معنا!",
    "Use code:": "استخدم كود:",
    "NEWCLEAN15": "NEWCLEAN15",
    "Save 20%": "خصم 20%",
    "Compound Residents": "سكان المجمعات",
    "Special rates for compound and community residents": "أسعار خاصة لسكان المجمعات والمجتمعات",
    "COMPOUND20": "COMPOUND20",
    "Free Service": "خدمة مجانية",
    "Loyalty Program": "برنامج الولاء",
    "Book 10 services and get your 11th cleaning free!": "احجز 10 خدمات واحصل على التنظيف الحادي عشر مجانًا!",
    "Automatically applied": "يطبق تلقائيًا",
    "Need a Custom Solution?": "هل تحتاج إلى حل مخصص؟",
    "Get a personalized quote tailored to your specific needs": "احصل على عرض سعر مخصص مصمم خصيصًا لاحتياجاتك",
    "We understand that every space and situation is unique. If you don't see a package that fits your needs, or if you have special requirements, our team is ready to create a customized cleaning solution just for you.": "نتفهم أن كل مساحة وحالة فريدة من نوعها. إذا لم تجد باقة تناسب احتياجاتك، أو إذا كانت لديك متطلبات خاصة، فإن فريقنا مستعد لإنشاء حل تنظيف مخصص لك فقط.",
    "Request Custom Quote": "اطلب عرض سعر مخصص",

    // صفحة Reviews (reviews.html)
    "What Our Customers Think": "ماذا يعتقد عملاؤنا",
    "Based on over 500 verified client reviews": "بناءً على أكثر من 500 تقييم عميل معتمد",
    "4.9": "4.9",
    "Average Rating": "متوسط التقييم",
    "98%": "98%",
    "Customer Satisfaction": "رضا العملاء",
    "500+": "+500",
    "Verified Reviews": "تقييمات معتمدة",
    "Filter Reviews:": "تصفية التقييمات:",
    "All Reviews": "جميع التقييمات",
    "Other Services": "خدمات أخرى",
    "Ahmed Al-Mana": "أحمد المانع",
    "Al Rayyan, Qatar": "الريان، قطر",
    "June 15, 2025": "15 يونيو 2025",
    "\"I've tried several cleaning services in Doha, but CleanQatar is by far the best. The team was punctual, professional, and thorough. My apartment has never been this clean! Their attention to detail is impressive, and they were respectful of my space and belongings. I've already booked my next cleaning session.\"": "\"لقد جربت العديد من خدمات التنظيف في الدوحة، ولكن كلين قطر هي الأفضل حتى الآن. كان الفريق دقيقًا في المواعيد ومحترفًا وشاملاً. لم تكن شقتي بهذه النظافة من قبل! اهتمامهم بالتفاصيل مثير للإعجاب، وكانوا يحترمون مساحتي وممتلكاتي. لقد حجزت بالفعل جلسة التنظيف التالية.\"",
    "Service: Home Cleaning": "الخدمة: تنظيف المنازل",
    "Sarah Thompson": "سارة طومسون",
    "May 28, 2025": "28 مايو 2025",
    "\"As a business owner, maintaining a clean office is essential. CleanQatar has been our cleaning service provider for the past six months, and they have exceeded our expectations. Their team is reliable, efficient, and thorough. Our employees appreciate coming to a clean workspace every day. Highly recommended for any business in Doha!\"": "\"بصفتي صاحب عمل، يعد الحفاظ على مكتب نظيف أمرًا ضروريًا. كانت كلين قطر مزود خدمة التنظيف لدينا طوال الستة أشهر الماضية، وقد تجاوزوا توقعاتنا. فريقهم موثوق به وفعال وشامل. يقدر موظفونا القدوم إلى مساحة عمل نظيفة كل يوم. موصى به للغاية لأي عمل تجاري في الدوحة!\"",
    "Service: Office Cleaning": "الخدمة: تنظيف المكاتب",
    "June 10, 2025": "10 يونيو 2025",
    "\"Having a large villa with multiple rooms and outdoor spaces makes cleaning challenging. The team from CleanQatar was exceptional in handling this task. They were organized, methodical, and left no corner untouched. From the marble floors to the chandeliers, everything was spotless. The team was also very polite and professional. I've signed up for their monthly package.\"": "\"إن امتلاك فيلا كبيرة بها غرف متعددة ومساحات خارجية يجعل التنظيف تحديًا. كان فريق كلين قطر استثنائيًا في التعامل مع هذه المهمة. كانوا منظمين ومنهجيين ولم يتركوا أي زاوية دون مساس. من الأرضيات الرخامية إلى الثريات، كان كل شيء نظيفًا تمامًا. كان الفريق أيضًا مهذبًا ومحترفًا للغاية. لقد اشتركت في باقتهم الشهرية.\"",
    "Service: Villa Cleaning": "الخدمة: تنظيف الفلل",
    "Fatima Al-Kuwari": "فاطمة الكواري",
    "May 30, 2025": "30 مايو 2025",
    "\"I hired CleanQatar for carpet and upholstery cleaning in my home. My carpets had several tough stains that I thought were permanent, but their team managed to remove them all! The upholstery looks and smells fresh. The team was knowledgeable about different fabric types and used appropriate cleaning methods. Very satisfied with the results.\"": "\"لقد استأجرت كلين قطر لتنظيف السجاد والمفروشات في منزلي. كانت سجادتي بها عدة بقع صعبة اعتقدت أنها دائمة، لكن فريقهم تمكن من إزالتها جميعًا! تبدو المفروشات منعشة ورائحتها طيبة. كان الفريق على دراية بأنواع الأقمشة المختلفة واستخدم طرق تنظيف مناسبة. راضٍ جدًا عن النتائج.\"",
    "Service: Carpet & Upholstery Cleaning": "الخدمة: تنظيف السجاد والمفروشات",
    "John Carter": "جون كارتر",
    "Al Sadd, Qatar": "السد، قطر",
    "June 5, 2025": "5 يونيو 2025",
    "\"As an expatriate living in Doha, finding reliable home services was a challenge until I discovered CleanQatar. Their booking process is straightforward, and the cleaning team was fantastic. They were thorough with their work and even helped rearrange furniture afterward. The pricing is reasonable for the quality of service provided.\"": "\"بصفتي مغتربًا أعيش في الدوحة، كان العثور على خدمات منزلية موثوقة تحديًا حتى اكتشفت كلين قطر. عملية الحجز الخاصة بهم مباشرة، وكان فريق التنظيف رائعًا. كانوا دقيقين في عملهم وساعدوا حتى في إعادة ترتيب الأثاث بعد ذلك. الأسعار معقولة لجودة الخدمة المقدمة.\"",
    "Abdulrahman Al-Jaber": "عبد الرحمن الجابر",
    "May 22, 2025": "22 مايو 2025",
    "\"We contracted CleanQatar for our commercial office space. The team is consistently reliable and maintains high standards. Our reception area, meeting rooms, and employee workspaces are always presentable for clients and comfortable for staff. The only reason for 4 stars instead of 5 is that occasionally some areas behind furniture are missed, but when pointed out, they immediately address it.\"": "\"لقد تعاقدنا مع كلين قطر لمساحة مكتبنا التجارية. الفريق موثوق به باستمرار ويحافظ على معايير عالية. منطقة الاستقبال وغرف الاجتماعات ومساحات عمل الموظفين لدينا دائمًا ما تكون لائقة للعملاء ومريحة للموظفين. السبب الوحيد لـ 4 نجوم بدلاً من 5 هو أنه في بعض الأحيان يتم تفويت بعض المناطق خلف الأثاث، ولكن عند الإشارة إليها، فإنهم يعالجونها على الفور.\"",
    "Share Your Experience": "شارك تجربتك",
    "Your feedback helps us improve our services": "تساعدنا ملاحظاتك على تحسين خدماتنا",
    "Location": "الموقع",
    "e.g., Doha, West Bay, etc.": "مثال: الدوحة، الخليج الغربي، إلخ.",
    "Your Rating *": "تقييمك *",
    "Add Photos (Optional)": "إضافة صور (اختياري)",
    "Add Photos": "إضافة صور",
    "You can add up to 3 photos": "يمكنك إضافة ما يصل إلى 3 صور",
    "Submit Review": "إرسال التقييم",
    "Review Submitted!": "تم إرسال التقييم!",
    "Thank you for sharing your experience. Your review will be visible after moderation.": "شكرًا لمشاركة تجربتك. سيكون تقييمك مرئيًا بعد المراجعة.",

    // صفحة Services (services.html)
    "Professional Cleaning Services in Qatar": "خدمات تنظيف احترافية في قطر",
    "Comprehensive solutions for all your cleaning needs": "حلول شاملة لجميع احتياجات التنظيف الخاصة بك",
    "At CleanQatar, we offer a wide range of professional cleaning services tailored to meet the unique needs of our clients. Whether you need residential cleaning, commercial solutions, or specialized services, our trained professionals deliver exceptional results using the latest equipment and eco-friendly products.": "في كلين قطر، نقدم مجموعة واسعة من خدمات التنظيف الاحترافية المصممة لتلبية الاحتياجات الفريدة لعملائنا. سواء كنت بحاجة إلى تنظيف سكني أو حلول تجارية أو خدمات متخصصة، يقدم محترفونا المدربون نتائج استثنائية باستخدام أحدث المعدات والمنتجات الصديقة للبيئة.",
    "Our comprehensive home cleaning service covers everything from dusting and vacuuming to kitchen and bathroom sanitization. We ensure every corner of your home is spotless and fresh.": "تغطي خدمة تنظيف المنازل الشاملة لدينا كل شيء بدءًا من إزالة الغبار والكنس الكهربائي وحتى تعقيم المطبخ والحمام. نضمن أن كل ركن من أركان منزلك نظيف ومنعش.",
    "Deep cleaning of all rooms": "تنظيف عميق لجميع الغرف",
    "Kitchen and bathroom sanitization": "تعقيم المطبخ والحمام",
    "Floor cleaning and mopping": "تنظيف الأرضيات ومسحها",
    "Dusting of furniture and fixtures": "إزالة الغبار عن الأثاث والتجهيزات",
    "Book This Service": "احجز هذه الخدمة",
    "Office & Commercial Cleaning": "تنظيف المكاتب والمباني التجارية",
    "Keep your workplace spotless and create a professional environment for your employees and clients. Our office cleaning services are designed to minimize disruption to your business while ensuring the highest standards of cleanliness.": "حافظ على مكان عملك نظيفًا تمامًا واخلق بيئة احترافية لموظفيك وعملائك. تم تصميم خدمات تنظيف المكاتب لدينا لتقليل تعطيل أعمالك مع ضمان أعلى معايير النظافة.",
    "Reception and common areas cleaning": "تنظيف مناطق الاستقبال والمناطق المشتركة",
    "Workstation and desk sanitization": "تعقيم محطات العمل والمكاتب",
    "Restroom cleaning and restocking": "تنظيف الحمامات وإعادة تزويدها بالمستلزمات",
    "Break room and kitchen cleaning": "تنظيف غرف الاستراحة والمطابخ",
    "Floor maintenance": "صيانة الأرضيات",
    "Our specialized villa and palace cleaning service addresses the unique needs of larger residences. We provide comprehensive cleaning solutions that ensure every room and outdoor space in your property is immaculate.": "تعالج خدمة تنظيف الفلل والقصور المتخصصة لدينا الاحتياجات الفريدة للمساكن الكبيرة. نقدم حلول تنظيف شاملة تضمن نظافة كل غرفة ومساحة خارجية في الممتلكات الخاصة بك بشكل لا تشوبه شائبة.",
    "Complete interior cleaning": "تنظيف داخلي كامل",
    "Garden and patio area cleaning": "تنظيف مناطق الحدائق والفناء",
    "Swimming pool area maintenance": "صيانة منطقة حمام السباحة",
    "Marble and natural stone care": "العناية بالرخام والحجر الطبيعي",
    "Chandelier and lighting fixture cleaning": "تنظيف الثريات وتركيبات الإضاءة",
    "Revive your carpets, rugs, and upholstery with our specialized cleaning service. We use professional equipment and safe cleaning agents to remove dirt, stains, and allergens while preserving the fabric quality.": "جدد سجادك وبسطك ومفروشاتك من خلال خدمة التنظيف المتخصصة لدينا. نستخدم معدات احترافية وعوامل تنظيف آمنة لإزالة الأوساخ والبقع والمواد المسببة للحساسية مع الحفاظ على جودة النسيج.",
    "Deep carpet cleaning and stain removal": "تنظيف عميق للسجاد وإزالة البقع",
    "Rug washing and restoration": "غسيل السجاد وترميمه",
    "Upholstery cleaning for furniture": "تنظيف مفروشات الأثاث",
    "Allergen removal": "إزالة مسببات الحساسية",
    "After your construction or renovation project is complete, our team will handle the challenging task of post-construction cleaning to make your space move-in ready and spotless.": "بعد اكتمال مشروع البناء أو التجديد الخاص بك، سيتولى فريقنا مهمة التنظيف الصعبة لما بعد البناء لجعل مساحتك جاهزة للانتقال إليها ونظيفة تمامًا.",
    "Removal of construction debris": "إزالة مخلفات البناء",
    "Dust removal from all surfaces": "إزالة الغبار من جميع الأسطح",
    "Cleaning of fixtures and fittings": "تنظيف التركيبات والتجهيزات",
    "Our professional disinfection and sanitization services use hospital-grade products to eliminate viruses, bacteria, and other pathogens from your home or office, creating a healthier environment.": "تستخدم خدمات التطهير والتعقيم الاحترافية لدينا منتجات بدرجة المستشفيات للقضاء على الفيروسات والبكتيريا ومسببات الأمراض الأخرى من منزلك أو مكتبك، مما يخلق بيئة أكثر صحة.",
    "Surface disinfection": "تطهير الأسطح",
    "Air purification": "تنقية الهواء",
    "High-touch point sanitization": "تعقيم نقاط اللمس العالية",
    "Antimicrobial treatments": "معالجات مضادة للميكروبات",
    "Regular sanitization programs": "برامج تعقيم منتظمة",
    "Ready to Experience our Services?": "هل أنت مستعد لتجربة خدماتنا؟"
  }
};

// التحقق مما إذا كانت اللغة مخزنة في المتصفح
function getCurrentLanguage() {
  return localStorage.getItem('language') || 'en';
}

// تحديث اللغة في المتصفح وتطبيق السمات على HTML
function setLanguage(lang) {
  localStorage.setItem('language', lang);
  document.documentElement.setAttribute('lang', lang);
  document.dir = lang === 'ar' ? 'rtl' : 'ltr';
}

// تطبيق الترجمة على العناصر 
function translatePage(lang) {
  // تحديث النص لجميع العناصر القابلة للترجمة (التي تحتوي على data-translate)
  document.querySelectorAll('[data-translate]').forEach(element => {
    const key = element.getAttribute('data-translate');
    if (translations[lang] && translations[lang][key]) {
      element.textContent = translations[lang][key];
    } else if (translations.en && translations.en[key]) { // Fallback to English if translation missing
        element.textContent = translations.en[key];
    } else {
        // console.warn(`Translation key "${key}" not found for language "${lang}" or fallback "en".`);
    }
  });

  // تحديث العناصر التي لا تحتوي على data-translate بشكل صريح (أكثر عمومية)
  // هذه يمكن أن تكون مفيدة للعناصر التي يتم إنشاؤها ديناميكيًا أو التي يصعب وضع data-translate عليها
  // لكنها أقل دقة وقد تترجم نصوصًا لا ينبغي ترجمتها إذا لم تكن المفاتيح دقيقة.
  const elementsToTranslate = 'a, button, h1, h2, h3, h4, h5, h6, p, span, label, strong, em, small, time, figcaption';
  document.querySelectorAll(elementsToTranslate).forEach(element => {
    if (!element.hasAttribute('data-translate') && element.childNodes.length > 0 && element.childNodes[0].nodeType === Node.TEXT_NODE) {
      const text = element.childNodes[0].textContent.trim();
      if (text && translations[lang] && translations[lang][text]) {
        element.childNodes[0].textContent = translations[lang][text];
      } else if (text && translations.en && translations.en[text]) { // Fallback for generic elements
        // element.childNodes[0].textContent = translations.en[text]; // Commented out to avoid over-translation
      }
    }
  });
  
  // تحديث النصوص داخل عناصر li (مع التأكد من أنها لا تحتوي على عناصر متداخلة مثل الروابط)
  document.querySelectorAll('li').forEach(element => {
    if (!element.hasAttribute('data-translate') && element.childNodes.length === 1 && element.childNodes[0].nodeType === Node.TEXT_NODE) {
      const text = element.textContent.trim();
      if (text && translations[lang] && translations[lang][text]) {
        element.textContent = translations[lang][text];
      } else if (text && translations.en && translations.en[text]) {
        // element.textContent = translations.en[text]; // Commented out to avoid over-translation
      }
    }
  });
  
  // تحديث العناصر النائبة (placeholders)
  document.querySelectorAll('[data-translate-placeholder]').forEach(element => {
    const key = element.getAttribute('data-translate-placeholder');
    if (translations[lang] && translations[lang][key]) {
      element.setAttribute('placeholder', translations[lang][key]);
    } else if (translations.en && translations.en[key]) {
      element.setAttribute('placeholder', translations.en[key]); // Fallback to English
    }
  });

  // تحديث زر تبديل اللغة
  const langToggle = document.getElementById('langToggle');
  const mobileLangToggle = document.getElementById('mobileLangToggle');
  
  if (lang === 'en') {
    if(langToggle) langToggle.textContent = translations.en['العربية'] || 'العربية';
    if(mobileLangToggle) mobileLangToggle.textContent = translations.en['العربية'] || 'العربية';
  } else { // lang is 'ar'
    if(langToggle) langToggle.textContent = translations.ar['English'] || 'English';
    if(mobileLangToggle) mobileLangToggle.textContent = translations.ar['English'] || 'English';
  }

  // تطبيق CSS للاتجاه
  applyDirectionStyles(lang);
}

// تطبيق أنماط الاتجاه (LTR / RTL)
function applyDirectionStyles(lang) {
  const rtlStylesheetId = 'rtl-styles';
  let rtlStylesheet = document.getElementById(rtlStylesheetId);
  
  if (lang === 'ar') {
    document.body.classList.add('rtl-active');
    document.body.classList.remove('ltr-active');
    if (!rtlStylesheet) {
      const styles = document.createElement('style');
      styles.id = rtlStylesheetId;
      styles.textContent = `
        body {
          direction: rtl;
          text-align: right;
          font-family: 'Tajawal', 'Poppins', sans-serif;
        }
        .header-inner, .nav-list, .footer-grid, .services-grid, .features-grid, 
        .testimonial-controls, .cta-buttons, .hero-buttons, .contact-info-grid, 
        .contact-grid, .faq-accordion, .booking-steps, .mission-vision-grid, .team-grid, .about-grid,
        .reviews-stats-content .stats-grid, .filter-options, .pricing-grid, .offers-grid, .service-detail-grid,
        .review-header, .rating-group .star-rating {
          flex-direction: row-reverse;
        }
        /* Specific cases for flex-direction */
        .pricing-card .pricing-header, .pricing-card .pricing-body, .pricing-card .pricing-footer {
            flex-direction: column; /* Keep vertical stacking for card internals */
        }
        .service-detail-grid.reverse { /* This class is used to alternate image/text */
            flex-direction: row !important; /* Override the general row-reverse for this specific case */
        }
        .service-icon, .feature-icon, .testimonial-rating, .mission-icon, .vision-icon, .values-icon, .booking-step-icon,
        .contact-icon, .stat-rating, .stat-number, .pricing-icon, .review-avatar {
          margin-right: 0;
          margin-left: 15px;
        }
        .footer-col ul li a:before, .page-header .breadcrumb a:after {
          margin-right: 0;
          margin-left: 8px;
          transform: rotate(180deg);
        }
        .contact-info li i, .social-icons a, .accordion-icon, .pagination-btn {
          margin-right: 0;
          margin-left: 10px;
        }
        .review-meta .review-location i, .review-service span:before { /* Example for specific icons */
            margin-right: 0;
            margin-left: 5px;
        }
        .form-row { /* For forms with multiple inputs in a row */
            flex-direction: row-reverse;
        }
        .form-row .form-group:first-child { margin-left: 0; margin-right: var(--form-gap, 1rem); }
        .form-row .form-group:last-child { margin-right: 0; margin-left: var(--form-gap, 1rem); }

        .contact-form label, .booking-form label, .review-form label {
          text-align: right;
        }
        .contact-form input, .contact-form select, .contact-form textarea,
        .booking-form input, .booking-form select, .booking-form textarea,
        .review-form input, .review-form select, .review-form textarea {
          text-align: right;
        }
        .section-header.left-align { text-align: right; }
        .accordion-header { justify-content: space-between; }
        .accordion-header h3 { margin-right: 0; margin-left: auto; }
        ul, ol { padding-right: 20px; padding-left: 0; }
        .mission-box ul li, .vision-box ul li, .values-box ul li, .pricing-features li {
          padding-right: 25px; padding-left: 0;
        }
        .mission-box ul li:before, .vision-box ul li:before, .values-box ul li:before, .pricing-features li i {
          right: 0; left: auto;
          margin-left: 5px; margin-right:0; /* Adjust icon spacing */
        }
        .pricing-features li.unavailable i { /* Ensure X icon is also RTL adjusted */
            right:0; left:auto;
        }
        .tab-header { justify-content: flex-start; /* Align tabs to the right */ }
        .pricing-tag { right: auto; left: 15px; border-radius: 0 5px 5px 0;} /* Adjust featured tag */
        .star-rating label { margin-right:0; margin-left: 2px;} /* Star rating in review form */
        .upload-btn-wrapper button i { margin-right:0; margin-left: 5px;}
      `;
      document.head.appendChild(styles);
    }
  } else {
    document.body.classList.add('ltr-active');
    document.body.classList.remove('rtl-active');
    if (rtlStylesheet) {
      rtlStylesheet.remove();
    }
    document.body.style.direction = 'ltr';
    document.body.style.textAlign = 'left';
    // Potentially re-apply LTR specific font if it was overridden by Tajawal
    document.body.style.fontFamily = "'Poppins', sans-serif";
  }
}

// إضافة سمة data-translate إلى العناصر التي تحتاج إلى ترجمة دقيقة
function prepareElementsForTranslation() {
  const setDataTranslate = (element, textKey) => {
    if (element) {
      const key = textKey || element.textContent.trim();
      if (key) {
        let isSimpleText = true;
        if (element.children.length > 0) {
            for(let i=0; i < element.children.length; i++) {
                if (element.children[i].nodeType === Node.ELEMENT_NODE && !['I', 'SPAN', 'STRONG', 'EM', 'B'].includes(element.children[i].tagName.toUpperCase())) {
                    isSimpleText = false;
                    break;
                }
            }
        }
        if(isSimpleText) element.setAttribute('data-translate', key);
      }
    }
  };

  // Navigation, mobile menu, breadcrumbs
  document.querySelectorAll('.nav-list li a, .mobile-menu li a, .breadcrumb span, .breadcrumb a').forEach(el => setDataTranslate(el));

  // Headings, paragraphs, specific text containers
  document.querySelectorAll('h1, h2, h3, h4, .hero-content p, .section-header p, .about-content p, .service-card p, .feature-card p, .testimonial-text p, .contact-info-card p, .faq-accordion .accordion-content p, .modal-content p:not(.small-text), .connect-social p, .intro-text, .quote-text, .offer-content p, .offer-code span, .offer-note span, .service-detail-content p, .review-content p, .review-location span, .review-date, .review-service span, .stat-card p, .filter-label span, .upload-note').forEach(el => setDataTranslate(el));
  
  // Specific headings that might have unique text or structure
  document.querySelectorAll('.section-header h2, .page-header h1, .contact-info-card h3, .faq-accordion .accordion-header h3, .modal-content h3, .connect-social h3, .footer-col h4, .pricing-header h3, .offer-content h3, .service-detail-content h3, .review-meta h4, .stat-card div:not([class*="stars"]):not([class*="icon"]), .team-info h3').forEach(el => setDataTranslate(el)); // Added team-info h3

  // Buttons, links with specific roles
  document.querySelectorAll('.btn, .cta-link, .contact-link, .read-more, .modal-btn, .service-link, .tab-button, .filter-btn, .pagination-btn').forEach(el => {
    if (el.textContent.trim() && (!el.querySelector('i.fas, i.fab') || el.textContent.trim().length > el.querySelector('i')?.textContent?.trim()?.length)) {
        setDataTranslate(el);
    }
  });

  // Form elements: labels, select options
  document.querySelectorAll('label, select option').forEach(el => setDataTranslate(el));
  
  // List items (simple text only or with simple span/strong/em children)
  document.querySelectorAll('.values-box li, .footer-col ul li > a, .footer-col .contact-info li, .pricing-features li, .service-features li').forEach(el => {
    const linkChild = el.querySelector('a');
    if (linkChild && el.childNodes.length === 1 && el.childNodes[0].nodeName === "A") {
        setDataTranslate(linkChild);
    } else if (!el.querySelector('ul, ol, div, p, img, svg') && (el.children.length === 0 || Array.from(el.children).every(child => ['SPAN', 'STRONG', 'EM', 'I', 'B'].includes(child.tagName.toUpperCase())))) {
        // If it has children, ensure they are simple inline elements before translating the whole li
        if (el.children.length > 0) {
            let textToTranslate = "";
            Array.from(el.childNodes).forEach(node => {
                if (node.nodeType === Node.TEXT_NODE) textToTranslate += node.textContent.trim() + " ";
                else if (node.nodeType === Node.ELEMENT_NODE && ['SPAN', 'STRONG', 'EM', 'B'].includes(node.tagName.toUpperCase())) textToTranslate += node.textContent.trim() + " ";
            });
            textToTranslate = textToTranslate.trim();
            if (textToTranslate) setDataTranslate(el, textToTranslate);

        } else if (el.childNodes.length === 1 && el.childNodes[0].nodeType === Node.TEXT_NODE) {
             setDataTranslate(el);
        }
    } else if (el.childNodes.length > 1 && el.childNodes[0].nodeType === Node.ELEMENT_NODE && el.childNodes[0].tagName === "I") {
        for (let i = 0; i < el.childNodes.length; i++) {
            if (el.childNodes[i].nodeType === Node.TEXT_NODE && el.childNodes[i].textContent.trim()) {
                const span = document.createElement('span');
                span.textContent = el.childNodes[i].textContent.trim();
                setDataTranslate(span, el.childNodes[i].textContent.trim());
                el.replaceChild(span, el.childNodes[i]);
                break; 
            }
        }
    }
  });

  // Specific page elements by class or structure
  document.querySelectorAll('.team-info p').forEach(el => setDataTranslate(el)); // team-info p
  document.querySelectorAll('.booking-steps h4, .booking-steps p').forEach(el => setDataTranslate(el));
  document.querySelectorAll('.need-help-card h3, .need-help-card p').forEach(el => setDataTranslate(el));
  document.querySelectorAll('.footer-bottom p').forEach(el => setDataTranslate(el));
  document.querySelectorAll('.pricing-price .currency, .pricing-price .amount, .pricing-price .duration').forEach(el => setDataTranslate(el));
  document.querySelectorAll('.offer-badge').forEach(el => setDataTranslate(el));


  // For placeholders in input fields
  document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(element => {
    const placeholderText = element.getAttribute('placeholder');
    if (placeholderText) {
      element.setAttribute('data-translate-placeholder', placeholderText);
    }
  });
}


// معالجة تبديل اللغة عند النقر على زر تبديل اللغة
function setupLanguageToggle() {
  const langToggle = document.getElementById('langToggle');
  const mobileLangToggle = document.getElementById('mobileLangToggle');
  
  const switchLang = (e) => {
    e.preventDefault();
    const currentLang = getCurrentLanguage();
    const newLang = currentLang === 'en' ? 'ar' : 'en';
    setLanguage(newLang); 
    translatePage(newLang); 
  };

  if (langToggle) {
    langToggle.addEventListener('click', switchLang);
  }
  
  if (mobileLangToggle) {
    mobileLangToggle.addEventListener('click', switchLang);
  }
}

// تهيئة نظام الترجمة عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
  const currentLang = getCurrentLanguage();
  setLanguage(currentLang); 
  prepareElementsForTranslation(); 
  translatePage(currentLang); 
  setupLanguageToggle(); 
});

// تصدير الدوال (إذا كنت تستخدمها كـ ES module)
export { getCurrentLanguage, setLanguage, translatePage, prepareElementsForTranslation };
