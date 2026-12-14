/** Лаба account-menu v1 (GS-014): юридическая страница — шаблон «заголовок + текст». Шапка и футер — как у всех страниц движка.
 *  Текст — рыба: юридические тексты и адреса придут отдельно (созвон 11.12, блок 8). */
import { SiteHeader } from '@/engine/common/SiteHeader'
import { SiteFooter } from '@/engine/common/SiteFooter'
import type { Viewer } from '@/match/state'
import '@/engine/pages/Schedule/SchedulePage.css'

const DOCS: Record<string, { title: string; date: string; parts: [string, string[]][] }> = {
  terms: { title: 'Пользовательское соглашение', date: 'Редакция от 1 декабря 2026', parts: [
    ['1. Общие положения', ['Настоящее соглашение регулирует использование сайта GoatScout. Пользуясь сайтом, вы принимаете его условия.', 'Текст — пример шаблона: юридическую редакцию пришлют отдельно.']],
    ['2. Аккаунт', ['Вход выполняется через Telegram. Вы отвечаете за сохранность доступа к своему аккаунту Telegram.']],
    ['3. Прогнозы и баллы', ['Баллы за прогнозы не являются деньгами и не обмениваются на них. Правила начисления публикуются на сайте.']],
    ['4. Изменения', ['Мы можем менять соглашение. Новая редакция действует с момента публикации на этой странице.']],
  ] },
  privacy: { title: 'Политика конфиденциальности', date: 'Редакция от 1 декабря 2026', parts: [
    ['1. Какие данные мы получаем', ['При входе через Telegram — имя, ник и аватар. Данные матчей — из открытых источников.', 'Текст — пример шаблона: юридическую редакцию пришлют отдельно.']],
    ['2. Зачем', ['Чтобы показать ваш профиль, прогнозы и баллы.']],
    ['3. Cookies', ['Сайт хранит настройки отображения в браузере: язык, строку матчей, скрытие счёта.']],
    ['4. Связь', ['По вопросам данных — напишите нам в Telegram.']],
  ] },
}

export function Legal({ doc, viewer }: { doc: string; viewer: Viewer }) {
  const d = DOCS[doc] ?? DOCS.terms
  return (
    <div className="spage legal-page">
      <SiteHeader active="" viewer={viewer} />
      <main className="legal-page__in">
        <h1 className="legal-page__h">{d.title}</h1>
        <p className="legal-page__date">{d.date}</p>
        {d.parts.map(([h, ps]) => <section key={h} className="legal-page__s"><h2>{h}</h2>{ps.map((x) => <p key={x}>{x}</p>)}</section>)}
      </main>
      <SiteFooter />
    </div>
  )
}
