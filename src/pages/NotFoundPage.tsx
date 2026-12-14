import { Button } from '../components/ui/Button'
import { usePageTitle } from '../hooks/usePageTitle'
import { useLanguage } from '../i18n/useLanguage'

export default function NotFoundPage() {
  const { t } = useLanguage()
  usePageTitle('404')
  return (
    <section className="notfound">
      <div className="container notfound__inner">
        <h1>{t.notFound.title}</h1>
        <p className="lead">{t.notFound.text}</p>
        <Button to="/">{t.notFound.home}</Button>
      </div>
    </section>
  )
}
