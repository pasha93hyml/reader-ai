import { Link } from 'react-router-dom'
import {useTranslation} from "react-i18next";

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { BookOpen, Languages, Brain, Sparkles } from 'lucide-react'

export const HomePage = () => {
  const {t} = useTranslation();

  const features = [
    {
      icon: <Languages className="h-8 w-8 text-primary" />,
      title: t('home.features.translation.title'),
      description: t('home.features.translation.description'),
    },
    {
      icon: <Brain className="h-8 w-8 text-primary" />,
      title: t('home.features.translation.title'),
      description: t('home.features.translation.description'),
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary" />,
      title: t('home.features.translation.title'),
      description: t('home.features.translation.description'),
    },
    {
      icon: <Sparkles className="h-8 w-8 text-primary" />,
      title: t('home.features.translation.title'),
      description: t('home.features.translation.description'),
    },
  ]

  return (
    <div className="max-w-6xl w-full mx-auto gap-y-12 flex flex-col justify-center">

      <div className="text-center space-y-4 py-12">
        <h1 className="text-5xl font-bold tracking-tight">
          {t('home.title').split('ReadSmart')[0]} <span className="text-primary">ReadSmart</span>
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          {t('home.subtitle')}
        </p>
        <div className="flex gap-4 justify-center pt-4">
          <Button size="lg" asChild>
            <Link to="/reader/1">{t('home.startReading')}</Link>
          </Button>
          <Button size="lg" variant="outline" asChild>
            <Link to="/admin">{t('home.adminPanel')}</Link>
          </Button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {features.map((feature, index) => (
          <Card key={index} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mb-2">{feature.icon}</div>
              <CardTitle>{feature.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription className="text-base">
                {feature.description}
              </CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="bg-primary text-primary-foreground">
        <CardHeader>
          <CardTitle className="text-2xl">{t('home.cta.title')}</CardTitle>
          <CardDescription className="text-primary-foreground/80 text-base">
            {t('home.cta.description')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Button size="lg" variant="secondary" asChild>
            <Link to="/reader/1">{t('home.cta.button')}</Link>
          </Button>
        </CardContent>
      </Card>
    </div>
  )
}