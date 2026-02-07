import {getTranslations} from 'next-intl/server';

export async function generateMetadata({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;
  const t = await getTranslations({locale, namespace: 'hero'});
  
  return {
    title: 'About Us - BromoBoom',
    description: t('subtitle'),
  };
}

export default async function AboutPage({params}: {params: Promise<{locale: string}>}) {
  const {locale} = await params;

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-orange-600 to-orange-500 bg-clip-text text-transparent">
            {locale === 'en' ? 'About BromoBoom' : 'Tentang BromoBoom'}
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            {locale === 'en' 
              ? 'Your trusted partner for unforgettable Mount Bromo adventures'
              : 'Mitra terpercaya Anda untuk petualangan Gunung Bromo yang tak terlupakan'}
          </p>
        </div>

        <div className="prose prose-lg dark:prose-invert mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 border border-gray-200 dark:border-gray-700">
            {locale === 'en' ? (
              <>
                <h2 className="text-3xl font-bold mb-4 text-orange-600">Who We Are</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  BromoBoom is a premier tour operator specializing in Mount Bromo and East Java adventures. 
                  With years of experience and deep local knowledge, we craft unforgettable journeys that 
                  showcase the natural beauty and cultural richness of this volcanic wonderland.
                </p>
                <h2 className="text-3xl font-bold mb-4 text-orange-600 mt-12">Our Mission</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  We are committed to providing exceptional, sustainable tourism experiences that benefit 
                  both travelers and local communities. Every tour we organize is designed with care for 
                  the environment and respect for local culture.
                </p>
              </>
            ) : (
              <>
                <h2 className="text-3xl font-bold mb-4 text-orange-600">Siapa Kami</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  BromoBoom adalah operator tur premier yang mengkhususkan diri dalam petualangan Gunung Bromo 
                  dan Jawa Timur. Dengan pengalaman bertahun-tahun dan pengetahuan lokal yang mendalam, kami 
                  menciptakan perjalanan tak terlupakan yang menampilkan keindahan alam dan kekayaan budaya 
                  negeri ajaib vulkanik ini.
                </p>
                <h2 className="text-3xl font-bold mb-4 text-orange-600 mt-12">Misi Kami</h2>
                <p className="text-gray-700 dark:text-gray-300 mb-6">
                  Kami berkomitmen untuk menyediakan pengalaman pariwisata berkelanjutan yang luar biasa yang 
                  menguntungkan wisatawan dan komunitas lokal. Setiap tur yang kami selenggarakan dirancang 
                  dengan kepedulian terhadap lingkungan dan menghormati budaya lokal.
                </p>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
