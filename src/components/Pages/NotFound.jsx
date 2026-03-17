import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { SEOHelmet } from '../SEOHelmet';

const NotFound = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language || 'ua';

  const isUa = lang === 'ua';

  return (
    <div className="flex-1 bg-slate-50 flex items-center justify-center px-4">
      <SEOHelmet
        title={isUa ? 'Сторінку не знайдено' : 'Страница не найдена'}
        description={isUa ? 'Сторінку не знайдено. Поверніться на головну сторінку HomeoLife.' : 'Страница не найдена. Вернитесь на главную страницу HomeoLife.'}
        keywords="404"
      />
      <div className="text-center max-w-md">
        <h1 className="text-6xl font-bold text-teal-700 mb-4">404</h1>
        <p className="text-xl text-slate-600 mb-8">
          {isUa
            ? 'На жаль, цю сторінку не знайдено'
            : 'К сожалению, эта страница не найдена'}
        </p>
        <Link
          to={`/${lang}`}
          className="inline-block bg-teal-700 text-white px-8 py-3 rounded-lg hover:bg-teal-800 transition-colors font-medium"
        >
          {isUa ? 'На головну' : 'На главную'}
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
