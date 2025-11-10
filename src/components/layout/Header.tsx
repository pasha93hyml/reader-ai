import { Link, useLocation } from 'react-router-dom'
import {useTranslation} from "react-i18next";
import { ThemeToggle } from '@/components/customUI/ThemeToggle'
import {LanguageSelector} from "@/components/customUI/LanguageSelector.tsx";
import { Button } from '@/components/ui/button'
import { BookOpen } from 'lucide-react'

export const Header = () => {
  const location = useLocation()
  const { t } = useTranslation()

  const isActive = (path: string) => location.pathname === path

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link
          to="/"
          className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity"
        >
          <BookOpen className="h-6 w-6 text-primary" />
          <span>ReadSmart</span>
        </Link>

        <nav className="flex items-center gap-2">
          <Button
            variant={isActive('/') ? 'default' : 'ghost'}
            asChild
          >
            <Link to="/">{t('nav.home')}</Link>
          </Button>

          <Button
            variant={isActive('/admin') ? 'default' : 'ghost'}
            asChild
          >
            <Link to="/admin">{t('nav.admin')}</Link>
          </Button>

          <div className="ml-2 flex gap-x-2 items-center">
            <LanguageSelector />
            <ThemeToggle />
          </div>
        </nav>
      </div>
    </header>
  )
}