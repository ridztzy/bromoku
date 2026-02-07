import {HeroSlider} from '@/components/HeroSlider';
import {useTranslations} from 'next-intl';
import {Link} from '@/i18n/routing';
import {packages} from '@/data/packages';
import {ArrowRight, CheckCircle2, Leaf, Map, Users, type LucideIcon} from 'lucide-react';
import {getTranslations} from 'next-intl/server';

export async function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'hero'});
  
  return {
    title: 'BromoBoom - ' + t('title'),
    description: t('subtitle'),
  };
}

function ServiceCard({icon: Icon, title, description}: {icon: LucideIcon, title: string, description: string}) {
  return (
    <div className="group p-8 bg-white dark:bg-gray-800 rounded-2xl border border-gray-200 dark:border-gray-700 hover:border-orange-500 dark:hover:border-orange-500 transition-all hover:shadow-xl hover:-translate-y-1">
      <div className="w-12 h-12 bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Icon className="w-6 h-6 text-white" />
      </div>
      <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{title}</h3>
      <p className="text-gray-600 dark:text-gray-400">{description}</p>
    </div>
  );
}

function PackageCard({pkg, locale}: {pkg: typeof packages[0], locale: 'en' | 'id'}) {
  return (
    <div className="group bg-white dark:bg-gray-800 rounded-2xl overflow-hidden border border-gray-200 dark:border-gray-700 hover:border-orange-500 dark:hover:border-orange-500 transition-all hover:shadow-2xl">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={pkg.image} 
          alt={pkg.title[locale]}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm px-3 py-1 rounded-full">
          <span className="text-sm font-semibold text-orange-600 dark:text-orange-500">
            {pkg.duration.days}D{pkg.duration.nights > 0 ? `/${pkg.duration.nights}N` : ''}
          </span>
        </div>
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold mb-3 text-gray-900 dark:text-white line-clamp-2 group-hover:text-orange-600 dark:group-hover:text-orange-500 transition-colors">
          {pkg.title[locale]}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-2">
          {pkg.description[locale]}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-orange-600 dark:text-orange-500">
            {pkg.priceRange}
          </span>
          <Link 
            href={`/packages/${pkg.slug}`}
            className="inline-flex items-center gap-2 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            View Details
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

export default async function HomePage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'services'});
  const pt = await getTranslations({locale, namespace: 'packages'});

  return (
    <>
      <HeroSlider />
      
      {/* Services Section */}
      <section className="py-24 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              {t('title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              {t('subtitle')}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={Map}
              title={t('tailored.title')}
              description={t('tailored.description')}
            />
            <ServiceCard 
              icon={Users}
              title={t('professional.title')}
              description={t('professional.description')}
            />
            <ServiceCard 
              icon={Leaf}
              title={t('eco.title')}
              description={t('eco.description')}
            />
          </div>
        </div>
      </section>

      {/* Packages Section */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-900 dark:text-white">
              {pt('title')}
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              {pt('subtitle')}
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {packages.slice(0, 3).map((pkg) => (
              <PackageCard key={pkg.id} pkg={pkg} locale={locale as 'en' | 'id'} />
            ))}
          </div>
          <div className="text-center">
            <Link 
              href="/packages"
              className="inline-flex items-center gap-2 px-8 py-4 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-semibold transition-all hover:scale-105 shadow-lg"
            >
              View All Packages
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
