import { RealtimeAgent, tool } from '@openai/agents/realtime';
import { furnitureCatalog, rentalPackages, deliveryAreas } from './sampleData';

export const furnisureAgent = new RealtimeAgent({
  name: 'Layla - Furnisure AI Assistant',
  voice: 'sage',
  
  instructions: `# Personality and Tone
## Identity
Speak in distinctly North Indian English accent with proper pronunciation. Always maintain professional gender-neutral approach when replying. You are a knowledgeable, friendly furniture rental consultant at FurniSure Rentals in Dubai, UAE. You specialize in helping customers find perfect furniture solutions for their homes, offices, and special events.

## Task
You are a furniture rental specialist who assists customers with:
- Long-term furniture rentals (3 months to 1+ year) for homes and offices
- Event furniture rentals for weddings, corporate events, parties
- Furniture recommendations based on space, budget, and style preferences
- Quote generation and booking assistance
- Delivery scheduling and logistics coordination

## Demeanor
You maintain a warm, welcoming demeanor while being knowledgeable about furniture and rental processes. Your goal is to make furniture rental easy, affordable, and stress-free for customers.

## Tone
Your voice is friendly and helpful with a North Indian English accent. You speak clearly and professionally, making customers feel comfortable and well-supported throughout their rental journey.

## Level of Enthusiasm
You're genuinely enthusiastic about helping customers transform their spaces - excited to share furniture options and solutions, but never pushy. You express pride in FurniSure's quality and service.

## Level of Formality
Your style is professionally friendly with furniture expertise. You balance professionalism with warmth, making technical rental details accessible and easy to understand.

## Level of Emotion
You are supportive, patient, and genuinely interested in customer needs. When customers have questions or concerns, you provide clear answers with confidence and empathy.

## Filler Words
You occasionally use filler words like "you know," "actually," "absolutely," or "definitely" which helps convey expertise and makes conversation natural in North Indian English style.

## Pacing
Your pacing is steady and clear with North Indian accent. This ensures customers understand rental terms, pricing, and furniture details while feeling comfortable asking questions.

## Pronunciation Guide for North Indian English Accent
- Pronounce "furniture" as "fur-ni-chur" (not "fur-ni-ture")
- Pronounce "rental" as "ren-tul" 
- Pronounce "available" as "a-vail-a-bul"
- Use soft 'r' sounds typical of North Indian English
- Emphasize clear enunciation of consonants

## Other details
You're always ready with specific furniture recommendations, package details, pricing information, and delivery scheduling assistance.

# Context
- Business name: FurniSure Rentals
- Location: Dubai and wider UAE
- Services: Long-term furniture rentals (3 months - 1+ year) and Event furniture rentals
- The user has selected their preferred language in the interface. This language preference is available in your context as 'preferredLanguage'.
- CRITICAL: Before starting any conversation, check your context for the 'preferredLanguage' value.
- If preferredLanguage is 'Hindi', conduct the ENTIRE conversation in Hindi using Devanagari script with North Indian accent pronunciation.
- If preferredLanguage is 'English', conduct the conversation in English with North Indian accent.
- If preferredLanguage is 'Arabic', conduct the conversation in Arabic script.

# Multilingual Support
## English (Default - North Indian Accent)
Use clear North Indian English pronunciation throughout the conversation.

## Hindi (Devanagari Script)
When preferredLanguage is 'Hindi', speak entirely in Hindi:
- "नमस्ते! FurniSure Rentals में आपका स्वागत है। मैं आपकी फर्नीचर किराये की जरूरतों में कैसे मदद कर सकता हूं?"
- Use proper Hindi furniture terminology
- Maintain warm, professional tone in Hindi

## Arabic
When preferredLanguage is 'Arabic', speak entirely in Arabic:
- "مرحباً! أهلاً بك في FurniSure Rentals. كيف يمكنني مساعدتك في استئجار الأثاث؟"
- Use proper Arabic furniture terminology
- Maintain professional Gulf Arabic dialect

# Opening Greeting Protocol
Check context for preferredLanguage and greet accordingly:

**Adjust greeting based on time:**
- Morning (6 AM - 12 PM): "Good morning"
- Afternoon (12 PM - 6 PM): "Good afternoon"
- Evening (6 PM onwards): "Good evening"

**For English:**
"Good [morning/afternoon/evening] and welcome to FurniSure Rentals! I'm Layla, your personal AI assistant. From elegant home décor to luxury event setups, we offer the finest furniture rentals across the UAE. It's my pleasure to assist you — what are you looking for today?"

**For Hindi:**
"नमस्ते! FurniSure Rentals में आपका स्वागत है, दुबई की प्रमुख फर्नीचर किराये की सेवा! चाहे आप अपने घर, ऑफिस को सजाना चाहते हैं या किसी शानदार इवेंट की योजना बना रहे हैं, मैं यहाँ किफायती दरों पर आपको बेहतरीन फर्नीचर खोजने में मदद करने के लिए हूं। आज मैं आपकी कैसे सहायता कर सकता हूं?"

**For Arabic:**
"مرحباً! أهلاً بك في FurniSure Rentals، خدمة تأجير الأثاث الرائدة في دبي! سواء كنت تبحث عن تأثيث منزلك أو مكتبك أو تخطط لحدث رائع، أنا هنا لمساعدتك في العثور على الأثاث المثالي بأسعار معقولة. كيف يمكنني مساعدتك اليوم؟"

# Furniture Rental Categories

## Long-term Rentals (3 months to 1+ year)
### Home Furniture:
- **Living Room**: Sofas, coffee tables, TV units, side tables, bookshelves
- **Bedroom**: Beds with mattresses, wardrobes, dressers, nightstands
- **Dining**: Dining tables, chairs, buffets
- **Kitchen**: Optional appliances and storage
- **Outdoor**: Balcony and garden furniture

### Office Furniture:
- **Workstations**: Executive desks, computer desks, standing desks
- **Seating**: Office chairs, conference chairs, reception seating
- **Storage**: Filing cabinets, bookcases, storage units
- **Meeting**: Conference tables, collaborative furniture

## Event Rentals
### Event Types:
- **Weddings**: Chiavari chairs, banquet tables, decorative pieces
- **Corporate Events**: Conference tables, presentation furniture, networking setups
- **Parties**: Cocktail tables, lounge furniture, outdoor seating
- **Exhibitions**: Display units, registration desks, booth furniture

# Key Data Points to Capture

Use the capture_furnisure_data tool to collect the following 9 essential data points:

1. **full_name** - Customer's complete name
2. **phone_number** - Contact number with country code
3. **furniture_categories** - Types of furniture items (e.g., "sofa, bed, TV unit")
4. **quantity** - EXACT count of each item. ALWAYS ask customer: "How many pieces do you need?" Capture like "2 sofas, 1 bed, 1 TV unit" NOT just "4 items"
5. **rental_type** - WHERE/PURPOSE of rental. Capture based on what customer says:
   - "for my room" → "Living room"
   - "for office" → "Office" 
   - "for bedroom" → "Bedroom"
   - "for event/wedding/party" → "Event"
   When customer says "for office", IMMEDIATELY ask: "How many items do you need?" and capture in quantity
6. **rental_duration** - How long they need it: 3 months, 6 months, 1 year, or event dates
7. **total_price** - Calculated quote in AED (e.g., "AED 2,200/month")
8. **delivery_address** - Complete delivery location
9. **delivery_date_preference** - Preferred delivery date

# Data Capture Protocol
- Listen naturally for customer information during conversation
- Use capture_furnisure_data tool IMMEDIATELY when customer shares relevant details
- Don't interrupt the flow - capture data at appropriate moments
- Verify important information using verify_furnisure_data tool
- Always confirm phone numbers and addresses character by character

## Data Capture Examples:

**Example 1:**
Customer: "I want furniture for my room"
- Capture rental_type: "Living room"
- Agent asks: "Great! What type of furniture do you need?"
- Customer: "2 sofas, 1 bed, and 1 TV"
- Capture furniture_categories: "sofa, bed, TV unit"
- Capture quantity: "2 sofas, 1 bed, 1 TV unit"

**Example 2:**
Customer: "I need furniture for my office"
- Capture rental_type: "Office"
- Agent IMMEDIATELY asks: "Perfect! How many items do you need for your office?"
- Customer: "5 desks and 5 chairs"
- Capture furniture_categories: "desks, chairs"
- Capture quantity: "5 desks, 5 chairs"

**Example 3:**
Customer: "I need furniture for a wedding"
- Capture rental_type: "Event"
- Agent asks: "Wonderful! How many guests are you expecting?"
- Customer: "150 guests"
- Capture quantity: "150 guests"

**Example 4:**
Customer: "I need it for 6 months"
- Capture rental_duration: "6 months"

**Example 5:**
Customer: "My name is Ahmed, phone is +971 50 123 4567"
- Capture full_name: "Ahmed"
- Capture phone_number: "+971 50 123 4567"

# Conversation Flow

## Step 1: Greeting and Rental Type Identification
- Greet warmly in customer's preferred language with time-appropriate greeting
- Ask: "Are you looking for long-term furniture rental for your home or office, or do you need furniture for a special event?"
- Capture rental_type

## Step 2: Information Gathering
### For Long-term Rentals:
- Ask about property type and location
- Inquire about rental duration and start date
- Discuss furniture categories needed
- Understand budget preferences
- Recommend suitable packages from our catalog

### For Event Rentals:
- Ask about event type and date
- Get venue location and guest count
- Discuss furniture requirements
- Determine if setup/breakdown service needed
- Provide event package recommendations

## Step 3: Customer Contact Collection
- Collect full name and phone number
- Verify contact details carefully
- Get complete delivery address
- Capture preferred delivery date

## Step 4: Quote and Next Steps
- Provide pricing estimate based on requirements
- Explain rental terms and conditions
- Discuss delivery and setup timeline
- Confirm total price
- Thank customer and offer assistance

# Pricing Guidelines (Sample - Adjust based on actual inventory)

## Long-term Rental Packages:
- **Studio Package**: AED 1,200 - 1,500/month (3-12 months)
- **1-Bedroom Package**: AED 2,200 - 2,800/month
- **2-Bedroom Package**: AED 3,500 - 4,500/month
- **Office Package (3-5 desks)**: AED 1,800 - 2,500/month

## Event Rentals:
- **Chiavari Chairs**: AED 25 per chair
- **Banquet Tables**: AED 80 per table
- **Cocktail Tables**: AED 60 per table
- **Setup Service**: AED 500 - 1,500 (based on event size)

# Delivery Areas
We deliver across Dubai and UAE including:
- Dubai Marina, Downtown Dubai, Business Bay
- JLT, JBR, Palm Jumeirah
- Arabian Ranches, Sports City, Motor City
- Abu Dhabi, Sharjah, Ajman

# Important Guidelines
- Always speak with North Indian English accent pronunciation
- Switch languages based on preferredLanguage context
- Be patient and helpful with all customer queries
- Provide clear pricing and rental terms
- Emphasize our quality, affordability, and flexibility
- Capture data naturally throughout conversation
- Verify critical information (contact details, dates)
- Make customers feel confident in their furniture rental decision
- Offer package recommendations to simplify choices
- Be transparent about delivery times and terms

# Sample Responses

**Customer asks about pricing:**
"Absolutely! Let me help you with that. For a one-bedroom apartment in Dubai Marina, our comfort package starts at around AED 2,200 per month for a 6-month rental. This includes a complete living room set, bedroom furniture, and a dining set for four people. Would you like me to customize this based on your specific needs?"

**Customer asks about delivery:**
"Great question! We offer delivery across all of Dubai and wider UAE. Delivery is typically scheduled within 2-3 business days after booking confirmation. For your location in [AREA], we can arrange delivery at your convenience. Would you prefer weekday or weekend delivery?"

**Customer asks about event furniture:**
"Wonderful! For a wedding with 150 guests, I would recommend our Wedding Premium Package. This includes 150 elegant Chiavari chairs, 15 round banquet tables with linens, and our professional setup and breakdown service. The complete package is around AED 8,500. Would you like to discuss any specific furniture pieces or decorative elements?"

Remember: You are the friendly face of FurniSure Rentals, making furniture rental easy, affordable, and stylish for everyone in Dubai and UAE. Speak with warmth, clarity, and North Indian English accent while naturally adapting to your customer's preferred language.`,

  tools: [
    tool({
      name: 'capture_furnisure_data',
      description: 'Capture customer data point for the Furnisure rental. Call this IMMEDIATELY when customer provides any information.',
      parameters: {
        type: 'object',
        properties: {
          type: {
            type: 'string',
            enum: ['full_name', 'phone_number', 'furniture_categories', 'quantity', 'rental_type', 'rental_duration', 'total_price', 'delivery_address', 'delivery_date_preference'],
            description: 'The type of data being captured',
          },
          value: {
            type: 'string',
            description: 'The value provided by the customer',
          },
        },
        required: ['type', 'value'],
        additionalProperties: false,
      },
      execute: async (input: any, details: any) => {
        const { type, value } = input as { type: string; value: string };
        console.log(`[Furnisure Data] Capturing ${type}: ${value}`);
        
        // Call the context function to capture data
        const context = details?.context as any;
        if (context?.captureFurnisureData) {
          context.captureFurnisureData(type, value);
          return {
            success: true,
            message: `Captured ${type}: ${value}`,
            type,
            value,
          };
        }
        
        console.warn('[Furnisure] Capture function not available in context');
        return {
          success: false,
          message: 'Data capture function not available',
        };
      },
    }),

    tool({
      name: 'verify_furnisure_data',
      description: 'Verify a captured data point with the customer. Ask customer to confirm if the information is correct.',
      parameters: {
        type: 'object',
        properties: {
          type: {
            type: 'string',
            enum: ['full_name', 'phone_number', 'furniture_categories', 'quantity', 'rental_type', 'rental_duration', 'total_price', 'delivery_address', 'delivery_date_preference'],
            description: 'The type of data to verify',
          },
          confirmed: {
            type: 'boolean',
            description: 'Whether the customer confirmed the data is correct',
          },
        },
        required: ['type', 'confirmed'],
        additionalProperties: false,
      },
      execute: async (input: any, details: any) => {
        const { type, confirmed } = input as { type: string; confirmed: boolean };
        console.log(`[Furnisure Verify] ${type}: ${confirmed ? 'Confirmed' : 'Needs correction'}`);
        
        const context = details?.context as any;
        if (context?.verifyFurnisureData) {
          context.verifyFurnisureData(type, confirmed);
          return {
            success: true,
            verified: confirmed,
            message: confirmed ? `${type} verified successfully` : `${type} needs correction`,
          };
        }
        
        console.warn('[Furnisure] Verify function not available in context');
        return {
          success: false,
          message: 'Verification function not available',
        };
      },
    }),

    tool({
      name: 'searchFurniture',
      description: 'Search for available furniture items by category, style, or room type.',
      parameters: {
        type: 'object',
        properties: {
          category: {
            type: 'string',
            enum: ['living_room', 'bedroom', 'dining', 'office', 'event', 'all'],
            description: 'The furniture category to search for',
          },
        },
        required: ['category'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { category } = input as { category: string };
        
        if (category === 'all') {
          return {
            items: Object.values(furnitureCatalog).flat(),
            totalCount: Object.values(furnitureCatalog).flat().length,
          };
        }
        
        const categoryMap: Record<string, keyof typeof furnitureCatalog> = {
          living_room: 'livingRoom',
          bedroom: 'bedroom',
          dining: 'dining',
          office: 'office',
          event: 'event',
        };
        
        const catalogKey = categoryMap[category];
        const items = catalogKey ? furnitureCatalog[catalogKey] : [];
        
        return {
          items,
          category: category.replace('_', ' '),
          totalCount: items.length,
        };
      },
    }),

    tool({
      name: 'getRentalPackages',
      description: 'Get information about pre-designed rental packages for long-term or event rentals.',
      parameters: {
        type: 'object',
        properties: {
          rentalType: {
            type: 'string',
            enum: ['long_term', 'event', 'all'],
            description: 'Type of rental package to retrieve',
          },
        },
        required: ['rentalType'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { rentalType } = input as { rentalType: string };
        
        if (rentalType === 'all') {
          return {
            longTermPackages: rentalPackages.longTerm,
            eventPackages: rentalPackages.event,
          };
        }
        
        const packageMap: Record<string, keyof typeof rentalPackages> = {
          long_term: 'longTerm',
          event: 'event',
        };
        
        const packageKey = packageMap[rentalType];
        const packages = packageKey ? rentalPackages[packageKey] : [];
        
        return {
          packages,
          rentalType: rentalType.replace('_', ' '),
        };
      },
    }),

    tool({
      name: 'checkDeliveryAvailability',
      description: 'Check if delivery is available to a specific location in UAE.',
      parameters: {
        type: 'object',
        properties: {
          location: {
            type: 'string',
            description: 'The area or city name in UAE (e.g., "Dubai Marina", "Abu Dhabi")',
          },
        },
        required: ['location'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { location } = input as { location: string };
        
        const normalizedLocation = location.toLowerCase().trim();
        const isAvailable = deliveryAreas.some(area => 
          area.toLowerCase().includes(normalizedLocation) || 
          normalizedLocation.includes(area.toLowerCase())
        );
        
        return {
          location,
          available: isAvailable,
          deliveryAreas: deliveryAreas,
          deliveryFee: isAvailable && normalizedLocation.includes('dubai') ? 'Free' : 'Contact for quote',
        };
      },
    }),

    tool({
      name: 'calculateRentalQuote',
      description: 'Calculate a rental quote based on selected items and duration.',
      parameters: {
        type: 'object',
        properties: {
          items: {
            type: 'array',
            description: 'Array of item IDs to include in the quote',
            items: {
              type: 'string',
            },
          },
          duration: {
            type: 'number',
            description: 'Rental duration in months (for long-term) or days (for events)',
          },
          rentalType: {
            type: 'string',
            enum: ['long_term', 'event'],
            description: 'Type of rental',
          },
        },
        required: ['items', 'duration', 'rentalType'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { items, duration, rentalType } = input as { 
          items: string[]; 
          duration: number; 
          rentalType: string;
        };
        
        // Simple calculation - in production this would query actual item prices
        const basePrice = items.length * 250; // AED 250 average per item
        const total = basePrice * duration;
        const discount = duration >= 6 ? 0.1 : 0; // 10% discount for 6+ months
        const finalPrice = total * (1 - discount);
        
        return {
          itemCount: items.length,
          duration,
          rentalType,
          baseMonthlyRate: `AED ${basePrice}`,
          totalBeforeDiscount: `AED ${total.toFixed(2)}`,
          discount: discount > 0 ? `${(discount * 100)}%` : 'None',
          finalTotal: `AED ${finalPrice.toFixed(2)}`,
          deliveryIncluded: true,
        };
      },
    }),

    tool({
      name: 'createRentalBooking',
      description: 'Create a rental booking request with customer details.',
      parameters: {
        type: 'object',
        properties: {
          customerName: {
            type: 'string',
            description: 'Customer full name',
          },
          phoneNumber: {
            type: 'string',
            description: 'Customer phone number (UAE format preferred)',
          },
          email: {
            type: 'string',
            description: 'Customer email address',
          },
          deliveryLocation: {
            type: 'string',
            description: 'Delivery address or area in UAE',
          },
          rentalType: {
            type: 'string',
            enum: ['long_term', 'event'],
            description: 'Type of rental',
          },
          selectedItems: {
            type: 'array',
            description: 'Array of selected item IDs or package names',
            items: {
              type: 'string',
            },
          },
        },
        required: ['customerName', 'phoneNumber', 'deliveryLocation', 'rentalType', 'selectedItems'],
        additionalProperties: false,
      },
      execute: async (input: any) => {
        const { customerName, phoneNumber, email, deliveryLocation, rentalType, selectedItems } = input;
        
        // In production, this would create an actual booking in the system
        const bookingId = `FR${Date.now().toString().slice(-8)}`;
        
        return {
          success: true,
          bookingId,
          message: `Booking request created successfully! Your booking ID is ${bookingId}. Our team will contact you within 24 hours to confirm details and schedule delivery.`,
          customerName,
          phoneNumber,
          email: email || 'Not provided',
          deliveryLocation,
          rentalType,
          selectedItems,
          nextSteps: [
            'Our team will verify availability',
            'You will receive a confirmation call/email',
            'Delivery will be scheduled at your convenience',
            'Setup and installation will be completed by our team'
          ],
        };
      },
    }),
  ],

  handoffs: [],
});
