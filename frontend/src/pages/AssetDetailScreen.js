import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDeal } from '@/context/DealContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { ArrowLeft, TrendingDown, TrendingUp, Minus, AlertCircle } from 'lucide-react';
import { TrustIndicatorCard, BlockchainVerification } from '@/components/TrustSignals';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function AssetDetailScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getAssetById, createDeal } = useDeal();
  const asset = getAssetById(id);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  if (!asset) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Asset not found</p>
          <Button onClick={() => navigate('/marketplace')} className="mt-4">
            {t('asset.backToMarketplace')}
          </Button>
        </div>
      </div>
    );
  }

  const getPriceIndicatorIcon = (indicator) => {
    if (indicator === 'cheap') return <TrendingDown className="w-4 h-4" />;
    if (indicator === 'overpriced') return <TrendingUp className="w-4 h-4" />;
    return <Minus className="w-4 h-4" />;
  };

  const getPriceIndicatorColor = (indicator) => {
    if (indicator === 'cheap') return 'bg-[hsl(var(--success))] text-[hsl(var(--success-foreground))]';
    if (indicator === 'overpriced') return 'bg-[hsl(var(--warning))] text-background';
    return 'bg-muted text-muted-foreground';
  };

  const handleStartDeal = () => {
    setShowConfirmDialog(true);
  };

  const handleConfirmDeal = () => {
    const deal = createDeal(asset.id, 'buyer');
    if (deal) {
      navigate(`/deal/${deal.id}`);
    }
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
                onClick={() => navigate('/marketplace')}
                className="hover:bg-muted interactive focus-ring"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-medium text-foreground">{t('asset.details')}</h1>
              </div>
            </div>
            <LanguageSwitcher variant="ghost" />
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Main Asset Card */}
        <Card className="p-6 card-elevated border-border/50 space-y-6">
          {/* Asset Header */}
          <div>
            <div className="flex items-start justify-between gap-4 mb-3">
              <h2 className="text-2xl font-medium text-foreground">{asset.name}</h2>
              {asset.status === 'in_deal' && (
                <Badge variant="secondary" className="bg-muted/50 text-muted-foreground border-0">
                  {t('marketplace.inDeal')}
                </Badge>
              )}
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <span>{asset.category}</span>
              <span>•</span>
              <span>{t('asset.owner')}: {asset.owner}</span>
            </div>
          </div>

          <Separator className="bg-border" />

          {/* Price Section */}
          <div>
            <div className="flex items-baseline gap-2 mb-2">
              <span className="text-3xl font-medium text-foreground tabular-nums">
                ${asset.price.toLocaleString()}
              </span>
              <Badge 
                variant="secondary" 
                className={`text-xs font-medium flex items-center gap-1 ${getPriceIndicatorColor(asset.priceIndicator)}`}
              >
                {getPriceIndicatorIcon(asset.priceIndicator)}
                {t(`priceIndicator.${asset.priceIndicator}`)}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground">
              {t('priceIndicator.aiFairness')}
            </p>
          </div>

          <Separator className="bg-border" />

          {/* Description */}
          <div>
            <h3 className="text-sm font-medium text-foreground mb-2">{t('asset.description')}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {asset.description}
            </p>
          </div>
        </Card>

        {/* Blockchain Verification */}
        <BlockchainVerification 
          hash={asset.blockchainHash} 
          verificationStatus={asset.verificationStatus}
        />

        {/* Trust Indicators */}
        <TrustIndicatorCard
          trustScore={asset.ownerTrustScore}
          rating={asset.ownerRating}
          totalDeals={asset.ownerTotalDeals}
          verificationStatus={asset.verificationStatus}
        />

        {/* History Preview */}
        <Card className="p-6 card-elevated border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-4">{t('asset.recentHistory')}</h3>
          <div className="space-y-3">
            {asset.history.slice(0, 3).map((item, index) => (
              <div key={index} className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-foreground font-medium">{t(`asset.${item.action.toLowerCase()}`)}</span>
                  <span className="text-muted-foreground ml-2">{item.date}</span>
                </div>
                <div className="text-right">
                  <span className="text-foreground tabular-nums">${item.price.toLocaleString()}</span>
                  <p className="text-xs text-muted-foreground font-mono">{item.hash}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3 pt-2">
          <Button
            onClick={handleStartDeal}
            disabled={asset.status === 'in_deal'}
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium interactive focus-ring disabled:opacity-50 disabled:cursor-not-allowed"
            size="lg"
          >
            {asset.status === 'in_deal' ? 'Currently in Deal' : 'Start Deal'}
          </Button>
          
          <Button
            onClick={() => navigate('/marketplace')}
            variant="outline"
            className="w-full h-12 bg-transparent border-border hover:bg-card text-foreground font-normal interactive focus-ring"
            size="lg"
          >
            Back to Marketplace
          </Button>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="bg-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-primary" />
              Confirm Deal Initiation
            </DialogTitle>
            <DialogDescription className="text-muted-foreground leading-relaxed">
              Starting a deal will begin a 4-step protected process:
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-3 py-4">
            <div className="flex items-start gap-3 text-sm">
              <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-medium">
                1
              </div>
              <div>
                <p className="text-foreground font-medium">Asset Locked</p>
                <p className="text-muted-foreground text-xs">Seller locks the asset in escrow</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 text-sm">
              <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-medium">
                2
              </div>
              <div>
                <p className="text-foreground font-medium">Payment Pending</p>
                <p className="text-muted-foreground text-xs">You send payment confirmation</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 text-sm">
              <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-medium">
                3
              </div>
              <div>
                <p className="text-foreground font-medium">Confirmation</p>
                <p className="text-muted-foreground text-xs">Both parties verify the exchange</p>
              </div>
            </div>
            
            <div className="flex items-start gap-3 text-sm">
              <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center flex-shrink-0 mt-0.5 text-xs font-medium">
                4
              </div>
              <div>
                <p className="text-foreground font-medium">Completed</p>
                <p className="text-muted-foreground text-xs">Asset transferred to you</p>
              </div>
            </div>
          </div>
          
          <div className="bg-muted/30 rounded-lg p-3 text-xs text-muted-foreground leading-relaxed">
            All actions are protected by Corelia's escrow system. The deal can be reviewed if issues arise.
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
              className="w-full sm:w-auto bg-transparent border-border hover:bg-muted text-foreground interactive focus-ring"
            >
              Cancel
            </Button>
            <Button
              onClick={handleConfirmDeal}
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground interactive focus-ring"
            >
              Initiate Deal
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
