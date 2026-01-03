import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Shield, Lock, CheckCircle2, User } from 'lucide-react';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function EntryScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      {/* Language Switcher - Top Right */}
      <div className="fixed top-4 right-4 z-10 flex items-center gap-2">
        <Button
          variant="ghost"
          size="icon"
          onClick={() => navigate('/profile')}
          className="hover:bg-card interactive focus-ring"
          title={t('profile.title')}
        >
          <User className="w-5 h-5" />
        </Button>
        <LanguageSwitcher />
      </div>

      <div className="w-full max-w-md space-y-8 animate-slide-up">
        {/* Logo and Title */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-card border border-border mb-2">
            <Shield className="w-8 h-8 text-primary" strokeWidth={1.5} />
          </div>
          <h1 className="text-4xl font-medium text-foreground tracking-tight">
            {t('entry.title')}
          </h1>
          <p className="text-base text-muted-foreground leading-relaxed max-w-sm mx-auto">
            {t('entry.subtitle')}
          </p>
        </div>

        {/* Trust Indicators */}
        <Card className="p-6 space-y-4 card-elevated border-border/50">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                <Lock className="w-4 h-4 text-primary" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm text-foreground font-medium">{t('entry.escrowProtection')}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                  {t('entry.escrowDesc')}
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                <CheckCircle2 className="w-4 h-4 text-primary" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm text-foreground font-medium">{t('entry.verifiedTransfers')}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                  {t('entry.verifiedDesc')}
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-3">
              <div className="mt-0.5">
                <Shield className="w-4 h-4 text-primary" strokeWidth={2} />
              </div>
              <div>
                <p className="text-sm text-foreground font-medium">{t('entry.disputeResolution')}</p>
                <p className="text-xs text-muted-foreground leading-relaxed mt-0.5">
                  {t('entry.disputeDesc')}
                </p>
              </div>
            </div>
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={() => navigate('/marketplace')}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium interactive focus-ring"
            size="lg"
          >
            {t('entry.browseMarketplace')}
          </Button>
          
          <Button
            onClick={() => navigate('/list-asset')}
            variant="outline"
            className="w-full h-12 bg-transparent border-border hover:bg-card text-foreground font-normal interactive focus-ring"
            size="lg"
          >
            {t('entry.listAsset')}
          </Button>
        </div>

        {/* Footer */}
        <p className="text-center text-xs text-muted-foreground">
          {t('entry.sessionSecured')}
        </p>
      </div>
    </div>
  );
}
