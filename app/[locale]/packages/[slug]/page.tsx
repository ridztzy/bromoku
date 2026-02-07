import {packages} from '@/data/packages';
import {Link} from '@/i18n/routing';
import {notFound} from 'next/navigation';
import {Check, Clock, ArrowLeft, Mail} from 'lucide-react';

export async function generateStaticParams() {
  return packages.map((pkg) => ({
    slug: pkg.slug,
  }));
}

export async function generateMetadata({params}: {params: Promise<{slug: string, locale: string}>}) {
  const {slug, locale} = await params;
  const pkg = packages.find(p => p.slug === slug);
  
  if (!pkg) return {};
  
  return {
    title: pkg.title[locale as 'en' | 'id'] + ' - BromoBoom',
    description: pkg.description[locale as 'en' | 'id'],
  };
}

export default async function PackageDetailPage({params}: {params: Promise<{slug: string, locale: string}>}) {
  const {slug, locale} = await params;
  const pkg = packages.find(p => p.slug === slug);

  if (!pkg) {
    notFound();
  }

  const loc = locale as 'en' | 'id';

  // JSON-LD Structured Data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Product',
    name: pkg.title[loc],
    description: pkg.description[loc],
    image: pkg.image,
    offers: {
      '@type': 'Offer',
      availability: 'https://schema.org/InStock',
      priceCurrency: 'IDR',
      price: '350000', // Base starting price
    }
  };

  return (
    <div className="pt-20 pb-16 min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {/* Hero Image */}
      <div className="relative h-[60vh] w-full">
        <img 
          src={pkg.image}
          alt={pkg.title[loc]}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="max-w-7xl mx-auto">
            <Link 
              href="/packages"
              className="inline-flex items-center gap-2 text-white mb-4 hover:text-orange-500 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Packages
            </Link>
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              {pkg.title[loc]}
            </h1>
            <div className="flex items-center gap-4 text-white">
              <div className="flex items-center gap-2">
                <Clock className="w-5 h-5" />
                <span className="font-medium">
                  {pkg.duration.days} {loc === 'en' ? 'Days' : 'Hari'}
                  {pkg.duration.nights > 0 && ` / ${pkg.duration.nights} ${loc === 'en' ? 'Nights' : 'Malam'}`}
                </span>
              </div>
              <span className="text-2xl font-bold">{pkg.priceRange}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            {/* Description */}
            <section>
              <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                {loc === 'en' ? 'Overview' : 'Ringkasan'}
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                {pkg.description[loc]}
              </p>
            </section>

            {/* Highlights */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                {loc === 'en' ? 'Highlights' : 'Sorotan'}
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {pkg.highlights[loc].map((highlight, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <div className="mt-1">
                      <Check className="w-5 h-5 text-orange-600" />
                    </div>
                    <span className="text-gray-700 dark:text-gray-300">{highlight}</span>
                  </div>
                ))}
              </div>
            </section>

            {/* Itinerary */}
            <section>
              <h2 className="text-3xl font-bold mb-6 text-gray-900 dark:text-white">
                {loc === 'en' ? 'Itinerary' : 'Rencana Perjalanan'}
              </h2>
              <div className="space-y-6">
                {pkg.itinerary[loc].map((day, idx) => (
                  <div key={idx} className="bg-white dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-orange-600 text-white rounded-full flex items-center justify-center font-bold">
                        {day.day}
                      </div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {day.title}
                      </h3>
                    </div>
                    <ul className="space-y-2">
                      {day.activities.map((activity, aidx) => (
                        <li key={aidx} className="flex items-start gap-3">
                          <Check className="w-4 h-4 text-orange-600 mt-1 flex-shrink-0" />
                          <span className="text-gray-600 dark:text-gray-400">{activity}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              {/* Included */}
              <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                  {loc === 'en' ? 'Included' : 'Termasuk'}
                </h3>
                <ul className="space-y-2">
                  {pkg.included[loc].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-green-600 mt-1 flex-shrink-0" />
                      <span className="text-sm text-gray-700 dark:text-gray-300">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Not Included */}
              <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 border border-gray-200 dark:border-gray-700">
                <h3 className="text-xl font-bold mb-4 text-gray-900 dark:text-white">
                  {loc === 'en' ? 'Not Included' : 'Tidak Termasuk'}
                </h3>
                <ul className="space-y-2">
                  {pkg.notIncluded[loc].map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <span className="text-gray-400 mt-1">•</span>
                      <span className="text-sm text-gray-600 dark:text-gray-400">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Booking CTA */}
              <div className="bg-gradient-to-br from-orange-600 to-orange-500 rounded-xl p-6 text-white space-y-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    {loc === 'en' ? 'Ready to Adventure?' : 'Siap Berpetualang?'}
                  </h3>
                  <p className="text-orange-100 text-sm">
                    {loc === 'en' 
                      ? 'Book now or ask us any questions!' 
                      : 'Pesan sekarang atau tanya kami apa saja!'}
                  </p>
                </div>
                
                {/* Main Action: WhatsApp Booking */}
                <a
                  href={`https://wa.me/6285231054190?text=${encodeURIComponent(
                    loc === 'en' 
                      ? `Hello, I'm interested in ${pkg.title.en}. Can you give me more details?` 
                      : `Halo, saya tertarik dengan paket ${pkg.title.id}. Bisa minta detail lebih lanjut?`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-lg font-bold shadow-md hover:shadow-lg transition-all transform hover:-translate-y-1"
                >
                  <Mail className="w-5 h-5" />
                  {loc === 'en' ? 'Book via WhatsApp' : 'Pesan via WhatsApp'}
                </a>

                <div className="border-t border-white/20 pt-4 space-y-3">
                  <p className="text-sm font-medium text-center text-orange-100">
                    {loc === 'en' ? 'Or ask us on social media:' : 'Atau tanya di medsos kami:'}
                  </p>
                  
                  {/* Secondary Actions: Social Media */}
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-white/30 hover:bg-white/10 rounded-lg text-sm font-medium transition-colors"
                  >
                    <span>📸</span> {loc === 'en' ? 'Ask on Instagram' : 'Tanya di Instagram'}
                  </Link>
                  <Link
                    href="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2 border border-white/30 hover:bg-white/10 rounded-lg text-sm font-medium transition-colors"
                  >
                    <span>📕</span> {loc === 'en' ? 'Ask on RedNote' : 'Tanya di RedNote'}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
