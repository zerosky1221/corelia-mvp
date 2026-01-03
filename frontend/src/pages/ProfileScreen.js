import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDeal } from '@/context/DealContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ArrowLeft, User, Shield, Star, CheckCircle, TrendingUp, Calendar, Award } from 'lucide-react';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import { TrustScore, SellerRating, VerificationBadge } from '@/components/TrustSignals';

export default function ProfileScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { currentUser, deals, assets } = useDeal();

  const completedDeals = deals.filter(d => d.status === 'completed');
  const activeDeals = deals.filter(d => d.status !== 'completed');
  const userAssets = assets.filter(a => a.owner === 'You' || a.owner === currentUser.name);

  const stats = {
    totalDeals: completedDeals.length,
    activeListings: userAssets.filter(a => a.status === 'available').length,
    inProgress: activeDeals.length,
    totalVolume: completedDeals.reduce((sum, deal) => sum + deal.asset.price, 0),
    averageDealValue: completedDeals.length > 0 
      ? completedDeals.reduce((sum, deal) => sum + deal.asset.price, 0) / completedDeals.length 
      : 0,
  };

  const memberSince = '2024-01-01';

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => navigate('/')}
                className="hover:bg-muted interactive focus-ring"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-medium text-foreground">{t('profile.title')}</h1>
              </div>
            </div>
            <LanguageSwitcher variant="ghost" />
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Profile Header */}
        <Card className="p-6 card-elevated border-border/50">
          <div className="flex items-start gap-4">
            <Avatar className="w-20 h-20 border-2 border-primary/20">
              <AvatarFallback className="bg-primary/10 text-primary text-2xl font-medium">
                {currentUser.name.charAt(0).toUpperCase()}
              </AvatarFallback>
            </Avatar>
            
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-2xl font-medium text-foreground">{currentUser.name}</h2>
                <VerificationBadge status={currentUser.verificationStatus} />
              </div>
              
              <div className="flex items-center gap-4 mb-3">
                <TrustScore score={currentUser.trustScore} size="lg" />
                <Separator orientation="vertical" className="h-6 bg-border" />
                <SellerRating rating={currentUser.rating} totalDeals={currentUser.totalDeals} />
              </div>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                <span>{t('profile.memberSince')}: {new Date(memberSince).toLocaleDateString()}</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Statistics */}
        <Card className="p-6 card-elevated border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-primary" />
            Статистика
          </h3>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-muted/20 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">{t('profile.completedDeals')}</p>
              <p className="text-2xl font-medium text-foreground tabular-nums">{stats.totalDeals}</p>
            </div>
            
            <div className="p-4 bg-muted/20 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">{t('profile.activeListings')}</p>
              <p className="text-2xl font-medium text-foreground tabular-nums">{stats.activeListings}</p>
            </div>
            
            <div className="p-4 bg-muted/20 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Активные сделки</p>
              <p className="text-2xl font-medium text-foreground tabular-nums">{stats.inProgress}</p>
            </div>
            
            <div className="p-4 bg-muted/20 rounded-lg">
              <p className="text-xs text-muted-foreground mb-1">Общий объём</p>
              <p className="text-2xl font-medium text-foreground tabular-nums">${stats.totalVolume.toLocaleString()}</p>
            </div>
          </div>
          
          {stats.averageDealValue > 0 && (
            <div className="mt-4 p-4 bg-primary/5 rounded-lg border border-primary/20">
              <div className="flex items-center justify-between">
                <span className="text-sm text-foreground">Средняя сделка</span>
                <span className="text-lg font-medium text-primary tabular-nums">
                  ${Math.round(stats.averageDealValue).toLocaleString()}
                </span>
              </div>
            </div>
          )}
        </Card>

        {/* Trust & Safety */}
        <Card className="p-6 card-elevated border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-4 flex items-center gap-2">
            <Shield className="w-4 h-4 text-primary" />
            Доверие и безопасность
          </h3>
          
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[hsl(var(--success))]/10 flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-[hsl(var(--success))]" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t('profile.verificationStatus')}</p>
                  <p className="text-xs text-muted-foreground">Email и телефон подтверждены</p>
                </div>
              </div>
              <CheckCircle className="w-5 h-5 text-[hsl(var(--success))]" />
            </div>
            
            <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Star className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">{t('profile.rating')}</p>
                  <p className="text-xs text-muted-foreground">На основе {currentUser.totalDeals} сделок</p>
                </div>
              </div>
              <span className="text-lg font-medium text-foreground tabular-nums">{currentUser.rating.toFixed(1)}</span>
            </div>
            
            <div className="flex items-center justify-between p-3 bg-muted/20 rounded-lg">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">Trust Score</p>
                  <p className="text-xs text-muted-foreground">Отличный уровень доверия</p>
                </div>
              </div>
              <span className="text-lg font-medium text-primary tabular-nums">{currentUser.trustScore}</span>
            </div>
          </div>
        </Card>

        {/* My Assets */}
        {userAssets.length > 0 && (
          <Card className="p-6 card-elevated border-border/50">
            <h3 className="text-sm font-medium text-foreground mb-4">Мои активы</h3>
            <div className="space-y-3">
              {userAssets.slice(0, 5).map((asset) => (
                <div 
                  key={asset.id}
                  onClick={() => navigate(`/asset/${asset.id}`)}
                  className="flex items-center justify-between p-3 bg-muted/20 rounded-lg hover:bg-muted/30 cursor-pointer interactive"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{asset.name}</p>
                    <p className="text-xs text-muted-foreground">{asset.category}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground tabular-nums">${asset.price.toLocaleString()}</p>
                    <Badge 
                      variant="secondary" 
                      className={`text-xs mt-1 ${
                        asset.status === 'available' 
                          ? 'bg-[hsl(var(--success))]/10 text-[hsl(var(--success))]' 
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {asset.status === 'available' ? 'Доступно' : 'В сделке'}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Recent Activity */}
        {completedDeals.length > 0 && (
          <Card className="p-6 card-elevated border-border/50">
            <h3 className="text-sm font-medium text-foreground mb-4">{t('profile.transactionHistory')}</h3>
            <div className="space-y-3">
              {completedDeals.slice(0, 5).map((deal) => (
                <div 
                  key={deal.id}
                  onClick={() => navigate(`/completion/${deal.id}`)}
                  className="flex items-center justify-between p-3 bg-muted/20 rounded-lg hover:bg-muted/30 cursor-pointer interactive"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">{deal.asset.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {new Date(deal.completedAt || deal.updatedAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-foreground tabular-nums">${deal.asset.price.toLocaleString()}</p>
                    <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs mt-1">
                      Завершено
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={() => navigate('/marketplace')}
            variant="outline"
            className="h-12 bg-transparent border-border hover:bg-card text-foreground interactive focus-ring"
          >
            Маркетплейс
          </Button>
          <Button
            onClick={() => navigate('/list-asset')}
            className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground interactive focus-ring"
          >
            Разместить актив
          </Button>
        </div>
      </div>
    </div>
  );
}
