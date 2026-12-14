import HeroBillboardBrandFloatingCards from "@/components/sections/hero/HeroBillboardBrandFloatingCards";
import GalleryCupTrack from "@/components/sections/gallery/GalleryCupTrack";
import FeaturesGridSplitLarge from "@/components/sections/features/FeaturesGridSplitLarge";
import FeaturesFilterGrid from "@/components/sections/features/FeaturesFilterGrid";
import PricingBeanClub from "@/components/sections/pricing/PricingBeanClub";
import ContactBar from "@/components/sections/contact/ContactBar";
import AuroraBackground from "@/components/backgrounds/AuroraBackground";
import LoaderSwirl from "@/components/loaders/LoaderSwirl";
import PinnedScrollIllustration from "@/components/animation/PinnedScrollIllustration";
import ParallaxFloatingElements from "@/components/animation/ParallaxFloatingElements";
import { Mail, MessageCircle, Phone } from "lucide-react";

export default function HomePage() {
  return (
    <>
      <AuroraBackground className="fixed" />

      <LoaderSwirl />

      <PinnedScrollIllustration />

      <ParallaxFloatingElements />

      <div id="hero" data-webild-section="HeroBillboardBrandFloatingCards" data-webild-section-id="HeroBillboardBrandFloatingCards-1" data-section="hero">
        <HeroBillboardBrandFloatingCards
          textAnimation="fade-blur"
          brand="Tidal Coffee Co."
          headline="Slow is the luxury."
          description="Small-batch coffee, roasted for the moments you don't rush."
          primaryButton={{
            text: "Explore Roast",
            href: "#menu"
          }}
          secondaryButton={{
            text: "Learn More",
            href: "#gallery"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/steaming-hot-beverage-cozy-cup_84443-84352.jpg"
          floatingCards={[
            {
              imageSrc: "https://img.b2bpic.net/free-photo/two-big-hermetic-packages-with-blank-labels-presented-front-craft-paper-bag-rustic-wooden-brick-red-table_346278-406.jpg",
              name: "Morning Tide"
            },
            {
              imageSrc: "https://img.b2bpic.net/free-photo/home-composition-with-cup-tea-flowers-blurred-background_169016-35878.jpg",
              name: "Deep Water"
            }
          ]}
        />
      </div>

      <div id="gallery" data-webild-section="GalleryCupTrack" data-webild-section-id="GalleryCupTrack-1" data-section="gallery" data-scene>
        <GalleryCupTrack
          tag="Origin & Process"
          title="The Bean: From Origin to Cup"
          items={[
            {
              title: "Highland Terroir",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-view-coffee-beans_23-2148464846.jpg",
              imageAlt: "Close-up view of coffee beans"
            },
            {
              title: "Selective Harvest",
              imageSrc: "https://img.b2bpic.net/free-photo/bunch-coffee-beans-out-white-mug_114579-46020.jpg",
              imageAlt: "Bunch of coffee beans out of white mug"
            },
            {
              title: "Small Batch Craft",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-small-vitamin-bomb-fresh-feijoas-fruits_140725-148859.jpg",
              imageAlt: "Close up on small vitamin bomb fresh feijoas fruits"
            },
            {
              title: "Slow Sun Drying",
              imageSrc: "https://img.b2bpic.net/free-photo/cup-coffee-brown-beans_114579-16759.jpg",
              imageAlt: "A cup of coffee on brown beans."
            },
            {
              title: "Artisanal Roast",
              imageSrc: "https://img.b2bpic.net/free-photo/flat-lay-natural-medicines_23-2148776417.jpg",
              imageAlt: "Flat lay of natural medicines"
            },
            {
              title: "Precision Grind",
              imageSrc: "https://img.b2bpic.net/free-photo/equipment-coffee-maker-barista_1150-11047.jpg",
              imageAlt: "equipment for coffee maker and barista"
            },
            {
              title: "Aroma & Bloom",
              imageSrc: "https://img.b2bpic.net/free-photo/male-barista-brewing-coffee_176420-17125.jpg",
              imageAlt: "Male barista brewing coffee"
            },
            {
              title: "The Mindful Cup",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-pair-coffee-beans_1112-447.jpg",
              imageAlt: "close up of coffee beans"
            }
          ]}
        />
      </div>

      <div id="services" data-webild-section="FeaturesGridSplitLarge" data-webild-section-id="FeaturesGridSplitLarge-1" data-section="services">
        <FeaturesGridSplitLarge
          textAnimation="fade-blur"
          tag="The Ritual"
          title="The Pour-over Ritual"
          description="A mindful sequence to extract deep clarity and warmth from our small-batch roasted beans."
          topItems={[
            {
              title: "1. The Grind",
              description: "Medium-coarse texture ground fresh right before brewing to unlock nuanced aromatic oils.",
              imageSrc: "https://img.b2bpic.net/free-photo/utensils-prepare-great-cup-coffee_1112-434.jpg"
            },
            {
              title: "2. The Bloom",
              description: "Saturate grounds evenly and pause for thirty seconds to allow trapped gases to escape cleanly.",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-dark-arrangement-with-chocolate-dessert_23-2148553168.jpg"
            }
          ]}
          bottomItem={{
            title: "3. The Pour",
            description: "Pour in slow, steady concentric circles to ensure balanced extraction and a clear, smooth finish in your ceramic cup.",
            imageSrc: "https://img.b2bpic.net/free-photo/still-life-hot-water-composition_23-2149055836.jpg",
            primaryButton: {
              text: "Send an Inquiry",
              href: "#contact"
            }
          }}
        />
      </div>

      <div id="menu" data-webild-section="FeaturesFilterGrid" data-webild-section-id="FeaturesFilterGrid-1" data-section="menu">
        <FeaturesFilterGrid
          textAnimation="fade-blur"
          tag="Our Roast"
          title="The Tidal Selection"
          description="Small-batch coffee roasted for moments you do not rush. Explore our curated roasts and rituals."
          categories={[
            "Whole Bean",
            "Equipment",
            "Subscriptions"
          ]}
          items={[
            {
              name: "Morning Tide",
              category: "Whole Bean",
              price: "$18",
              tastingNotes: "citrus, honey",
              imageSrc: "https://img.b2bpic.net/free-photo/coffee-composition-with-bag-coffee-beans_23-2147671464.jpg"
            },
            {
              name: "Low Tide",
              category: "Whole Bean",
              price: "$19",
              tastingNotes: "caramel, almond",
              imageSrc: "https://img.b2bpic.net/free-photo/mocha-cup-bean-coffee-espresso_1323-10.jpg"
            },
            {
              name: "Deep Water",
              category: "Whole Bean",
              price: "$20",
              tastingNotes: "dark chocolate, smoke",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-coffee-beans-organic-background_23-2148872803.jpg"
            },
            {
              name: "Monthly Letter",
              category: "Subscriptions",
              price: "$15",
              tastingNotes: "monthly newsletter & brew guide",
              imageSrc: "https://img.b2bpic.net/free-photo/blank-white-paper-gift-boxes-wooden-floor_1150-34374.jpg"
            },
            {
              name: "Pour-Over Dripper",
              category: "Equipment",
              price: "$32",
              tastingNotes: "ceramic conical dripper, precise flow",
              imageSrc: "https://img.b2bpic.net/free-photo/close-up-making-coffee-process_23-2148366531.jpg"
            },
            {
              name: "Manual Grinder",
              category: "Equipment",
              price: "$65",
              tastingNotes: "precision stainless steel burr set",
              imageSrc: "https://img.b2bpic.net/free-photo/top-view-fresh-roasted-coffee-beans-falling-out-burlap-bag-red-background_141793-25505.jpg"
            },
            {
              name: "Moka Pot",
              category: "Equipment",
              price: "$45",
              tastingNotes: "classic stovetop espresso brewing",
              imageSrc: "https://img.b2bpic.net/free-photo/coffee-concept-with-bag-moka-pot_23-2147671409.jpg"
            },
            {
              name: "Brew Gear Set",
              category: "Equipment",
              price: "$110",
              tastingNotes: "complete artisanal pour-over kit",
              imageSrc: "https://img.b2bpic.net/free-photo/ordered-composition-baking-tools_23-2150096557.jpg"
            }
          ]}
          allLabel="All"
        />
      </div>

      <div id="pricing" data-webild-section="PricingBeanClub" data-webild-section-id="PricingBeanClub-1" data-section="pricing">
        <PricingBeanClub
          tag="The Bean Club"
          title="Small-batch roasts delivered on your schedule"
          description="Select your preferred roast frequency and quantity. Freshly roasted micro-lots shipped directly to your door."
          items={[
            {
              title: "The Solitary Bag",
              price: "$24",
              period: "/ month",
              description: "One 12 oz bag of rotating single-origin whole bean coffee.",
              features: [
                "Roasted on order date",
                "Origin story tasting notes",
                "Complimentary shipping"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/cup-aroma-coffee-with-coffee-beans-dark-board_114579-60410.jpg",
              imageAlt: "A cup of aroma coffee with coffee beans on dark board",
              button: {
                text: "Select Plan",
                href: "#contact"
              }
            },
            {
              title: "The Ritual Pair",
              price: "$44",
              period: "/ month",
              description: "Two 12 oz bags featuring seasonal roasts and house selections.",
              features: [
                "Roasted on order date",
                "Origin story tasting notes",
                "Custom grind preference",
                "Complimentary shipping"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-view-coffee-cup-with-grinded-coffee-spices-coffee-beans-cookies-wooden-sack-background-horizontal_176474-64413.jpg",
              imageAlt: "High angle view coffee in cup with grinded coffee, spices, coffee beans, cookies on wooden and sack background. horizontal",
              button: {
                text: "Select Plan",
                href: "#contact"
              }
            },
            {
              title: "Roaster Reserve",
              price: "$62",
              period: "/ month",
              description: "Three 12 oz bags of rare micro-lots handpicked by our roaster.",
              features: [
                "Exclusive micro-lot access",
                "Detailed brew guide included",
                "Custom grind preference",
                "Complimentary shipping"
              ],
              imageSrc: "https://img.b2bpic.net/free-photo/high-angle-coffee-concept_23-2148464863.jpg",
              imageAlt: "High angle of coffee concept",
              button: {
                text: "Select Plan",
                href: "#contact"
              }
            }
          ]}
        />
      </div>

      <div id="contact" data-webild-section="ContactBar" data-webild-section-id="ContactBar-1" data-section="contact">
        <ContactBar
          textAnimation="fade-blur"
          tag="Get in Touch"
          title="Send an inquiry or connect"
          options={[
            {
              icon: Mail,
              label: "Email",
              href: "mailto:hello@tidalcoffeeco.com"
            },
            {
              icon: Phone,
              label: "Phone",
              href: "tel:+14158902143"
            },
            {
              icon: MessageCircle,
              label: "WhatsApp",
              href: "https://wa.me/14158902143"
            }
          ]}
        />
      </div>
    </>
  );
}
