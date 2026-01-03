import { useTranslation } from 'react-i18next';
import { Shield, Star, CheckCircle, AlertCircle } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';

export const TrustScore = ({ score, size = 'md' }) => {
  const getScoreColor = (score) => {
    if (score >= 90) return 'text-[hsl(var(--success))]';
    if (score >= 75) return 'text-primary';
    if (score >= 60) return 'text-[hsl(var(--warning))]';
    return 'text-destructive';
  };

  const getScoreLabel = (score) => {
    if (score >= 90) return 'Excellent';
    if (score >= 75) return 'Good';
    if (score >= 60) return 'Fair';
    return 'Low';
  };

  const sizeClasses = {
    sm: 'text-sm',
    md: 'text-base',
    lg: 'text-lg',
  };

  return (
    <div className="flex items-center gap-2">
      <Shield className={`w-4 h-4 ${getScoreColor(score)}`} />
      <span className={`font-medium ${getScoreColor(score)} ${sizeClasses[size]} tabular-nums`}>
        {score}
      </span>
      <span className="text-xs text-muted-foreground">{getScoreLabel(score)}</span>
    </div>
  );
};

export const SellerRating = ({ rating, totalDeals }) => {
  return (
    <div className="flex items-center gap-2">
      <div className="flex items-center gap-1">
        <Star className="w-4 h-4 fill-[hsl(var(--warning))] text-[hsl(var(--warning))]" />
        <span className="font-medium text-foreground tabular-nums">{rating.toFixed(1)}</span>
      </div>
      <span className="text-xs text-muted-foreground">({totalDeals} deals)</span>
    </div>
  );
};

export const VerificationBadge = ({ status }) => {
  const { t } = useTranslation();
  
  if (status === 'verified') {
    return (
      <Badge className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 flex items-center gap-1">
        <CheckCircle className="w-3 h-3" />
        {t('profile.verified')}
      </Badge>
    );
  }
  
  return (
    <Badge variant="outline" className="border-muted text-muted-foreground flex items-center gap-1">
      <AlertCircle className="w-3 h-3" />
      {t('profile.notVerified')}
    </Badge>
  );
};

export const TrustIndicatorCard = ({ trustScore, rating, totalDeals, verificationStatus }) => {
  const { t } = useTranslation();

  return (
    <Card className="p-4 card-elevated border-border/50">
      <h3 className="text-sm font-medium text-foreground mb-3">{t('asset.trustIndicators')}</h3>
      <div className="space-y-3">
        <div>
          <p className="text-xs text-muted-foreground mb-1">Trust Score</p>
          <TrustScore score={trustScore} />
        </div>
        
        <div>
          <p className="text-xs text-muted-foreground mb-1">{t('profile.rating')}</p>
          <SellerRating rating={rating} totalDeals={totalDeals} />
        </div>
        
        <div>
          <p className="text-xs text-muted-foreground mb-1">{t('profile.verificationStatus')}</p>
          <VerificationBadge status={verificationStatus} />
        </div>

        <div className="pt-2">
          <p className="text-xs text-muted-foreground mb-2">Trust Level</p>
          <Progress value={trustScore} className="h-2" />
        </div>
      </div>
    </Card>
  );
};

export const BlockchainVerification = ({ hash, verificationStatus }) => {
  const { t } = useTranslation();

  return (
    <Card className="p-4 card-elevated border-border/50">
      <div className="flex items-start gap-3">
        <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <p className="text-sm font-medium text-foreground">{t('asset.blockchainHash')}</p>
            <VerificationBadge status={verificationStatus} />
          </div>
          <code className="text-xs text-muted-foreground font-mono break-all">
            {hash}
          </code>
          <p className="text-xs text-muted-foreground mt-2">
            {t('asset.verifyHistory')}
          </p>
        </div>
      </div>
    </Card>
  );
};
