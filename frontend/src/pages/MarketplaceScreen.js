import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDeal } from '@/context/DealContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, TrendingDown, TrendingUp, Minus } from 'lucide-react';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';

export default function MarketplaceScreen() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { assets } = useDeal();
  const [filter, setFilter] = useState('all'); // all, available, in_deal

  const filteredAssets = assets.filter(asset => {
    if (filter === 'all') return true;
    return asset.status === filter;
  });

  const getPriceIndicatorIcon = (indicator) => {
    if (indicator === 'cheap') return <TrendingDown className="w-3.5 h-3.5" />;
    if (indicator === 'overpriced') return <TrendingUp className="w-3.5 h-3.5" />;
    return <Minus className="w-3.5 h-3.5" />;
  };

  const getPriceIndicatorColor = (indicator) => {
    if (indicator === 'cheap') return 'bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]';
    if (indicator === 'overpriced') return 'bg-[hsl(var(--warning))] text-background';
    return 'bg-muted text-muted-foreground';
  };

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
                <h1 className="text-xl font-medium text-foreground">{t('marketplace.title')}</h1>
                <p className="text-xs text-muted-foreground">{t('marketplace.assetsAvailable', { count: filteredAssets.length })}</p>
              </div>
            </div>
            <LanguageSwitcher variant="ghost" />
          </div>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="max-w-2xl mx-auto px-4 py-4">
        <div className="flex gap-2">
          <Button
            variant={filter === 'all' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('all')}
            className={`interactive focus-ring ${filter === 'all' ? 'bg-primary text-primary-foreground' : 'bg-transparent border-border text-foreground hover:bg-muted'}`}
          >
            {t('common.all')}
          </Button>
          <Button
            variant={filter === 'available' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('available')}
            className={`interactive focus-ring ${filter === 'available' ? 'bg-primary text-primary-foreground' : 'bg-transparent border-border text-foreground hover:bg-muted'}`}
          >
            {t('marketplace.available')}
          </Button>
          <Button
            variant={filter === 'in_deal' ? 'default' : 'outline'}
            size="sm"
            onClick={() => setFilter('in_deal')}
            className={`interactive focus-ring ${filter === 'in_deal' ? 'bg-primary text-primary-foreground' : 'bg-transparent border-border text-foreground hover:bg-muted'}`}
          >
            {t('marketplace.inDeal')}
          </Button>
        </div>
      </div>

      {/* Asset List */}
      <div className="max-w-2xl mx-auto px-4 pb-8">
        <div className="space-y-3">
          {filteredAssets.map((asset) => (
            <Card
              key={asset.id}
              onClick={() => navigate(`/asset/${asset.id}`)}
              className="p-4 card-elevated border-border/50 hover:border-primary/30 cursor-pointer interactive group"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base font-medium text-foreground truncate group-hover:text-primary transition-colors">
                      {asset.name}
                    </h3>
                    {asset.status === 'in_deal' && (
                      <Badge variant="secondary" className="text-xs bg-muted/50 text-muted-foreground border-0">
                        {t('marketplace.inDeal')}
                      </Badge>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-2 text-xs text-muted-foreground mb-2">
                    <span>{asset.category}</span>
                    <span>•</span>
                    <span>{t('marketplace.pastDeals', { count: asset.pastDeals })}</span>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge 
                      variant="secondary" 
                      className={`text-xs font-medium flex items-center gap-1 ${getPriceIndicatorColor(asset.priceIndicator)}`}
                    >
                      {getPriceIndicatorIcon(asset.priceIndicator)}
                      {t(`priceIndicator.${asset.priceIndicator}`)}
                    </Badge>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-xl font-medium text-foreground tabular-nums">
                    ${asset.price.toLocaleString()}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {t('marketplace.by')} {asset.owner}
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
