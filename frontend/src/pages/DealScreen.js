import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useDeal } from '@/context/DealContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2, Clock, AlertCircle, ArrowLeft, Home } from 'lucide-react';
import { toast } from 'sonner';
import { LanguageSwitcher } from '@/components/LanguageSwitcher';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

export default function DealScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { t } = useTranslation();
  const { getDealById, updateDealStep, completeDeal, getUserRole } = useDeal();
  const deal = getDealById(id);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [actionType, setActionType] = useState('');

  useEffect(() => {
    if (!deal) {
      navigate('/marketplace');
    }
  }, [deal, navigate]);

  if (!deal) {
    return null;
  }

  const userRole = getUserRole(id);
  const isBuyer = deal.buyerRole;

  const getStepStatus = (step) => {
    if (step.status === 'completed') return 'completed';
    if (step.id === deal.currentStep) return 'active';
    return 'pending';
  };

  const getStepIcon = (step) => {
    const status = getStepStatus(step);
    if (status === 'completed') {
      return <CheckCircle2 className="w-5 h-5 text-[hsl(var(--success))]" />;
    }
    if (status === 'active') {
      return (
        <div className="w-5 h-5 rounded-full border-2 border-primary flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-primary status-dot-waiting" />
        </div>
      );
    }
    return (
      <div className="w-5 h-5 rounded-full border-2 border-muted flex items-center justify-center" />
    );
  };

  const getInstructions = () => {
    if (deal.status === 'completed') {
      return t('deal.dealCompleted');
    }

    if (deal.status === 'disputed') {
      return t('deal.dealDisputed');
    }

    switch (deal.currentStep) {
      case 1:
        return isBuyer ? t('deal.sellerWaiting') : t('deal.sellerConfirm');
      case 2:
        return isBuyer ? t('deal.buyerSendPayment') : t('deal.buyerWaitingPayment');
      case 3:
        return isBuyer ? t('deal.buyerWaitingConfirm') : t('deal.sellerConfirmPayment');
      case 4:
        return isBuyer ? t('deal.buyerConfirmAsset') : t('deal.sellerWaitingAssetConfirm');
      default:
        return 'Processing...';
    }
  };

  const canTakeAction = () => {
    if (deal.status === 'completed' || deal.status === 'disputed') return false;
    
    switch (deal.currentStep) {
      case 1:
        return !isBuyer;
      case 2:
        return isBuyer;
      case 3:
        return !isBuyer;
      case 4:
        return isBuyer;
      default:
        return false;
    }
  };

  const getActionLabel = () => {
    switch (deal.currentStep) {
      case 1:
        return t('deal.confirmAssetLocked');
      case 2:
        return t('deal.confirmPaymentSent');
      case 3:
        return t('deal.confirmPaymentReceived');
      case 4:
        return t('deal.confirmAssetReceived');
      default:
        return t('common.continue');
    }
  };

  const handleAction = () => {
    setActionType(getActionLabel());
    setShowConfirmDialog(true);
  };

  const handleConfirmAction = () => {
    if (deal.currentStep === 4) {
      completeDeal(deal.id);
      toast.success(t('toast.dealCompletedSuccess'), {
        description: t('toast.assetTransferred'),
      });
      setTimeout(() => {
        navigate(`/completion/${deal.id}`);
      }, 500);
    } else {
      updateDealStep(deal.id, deal.currentStep, 'completed');
      toast.success(t('toast.stepCompleted'), {
        description: t('toast.movingToNext'),
      });
    }
    setShowConfirmDialog(false);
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
                title={t('common.back')}
              >
                <Home className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-xl font-medium text-foreground">{t('deal.inProgress')}</h1>
                <p className="text-xs text-muted-foreground">{t('deal.stepOf', { current: deal.currentStep, total: deal.totalSteps })}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge 
                variant="secondary" 
                className="bg-[hsl(var(--waiting))]/10 text-[hsl(var(--waiting))] border-0"
              >
                {t('deal.active')}
              </Badge>
              <LanguageSwitcher variant="ghost" />
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Deal Parties */}
        <Card className="p-6 card-elevated border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-4">{t('deal.dealParties')}</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">{t('deal.buyer')}</p>
              <p className="text-sm text-foreground font-medium">
                {deal.buyer}
                {isBuyer && <span className="text-primary ml-1">{t('deal.you')}</span>}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">{t('deal.seller')}</p>
              <p className="text-sm text-foreground font-medium">
                {deal.seller}
                {!isBuyer && <span className="text-primary ml-1">{t('deal.you')}</span>}
              </p>
            </div>
          </div>
          
          <Separator className="bg-border my-4" />
          
          <div>
            <p className="text-xs text-muted-foreground mb-1">{t('completion.asset')}</p>
            <p className="text-base text-foreground font-medium">{deal.asset.name}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{deal.asset.category}</p>
          </div>
          
          <Separator className="bg-border my-4" />
          
          <div className="flex items-baseline justify-between">
            <p className="text-xs text-muted-foreground">{t('deal.dealAmount')}</p>
            <p className="text-xl text-foreground font-medium tabular-nums">
              ${deal.asset.price.toLocaleString()}
            </p>
          </div>
        </Card>

        {/* Progress Timeline */}
        <Card className="p-6 card-elevated border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-6">{t('deal.dealProgress')}</h3>
          <div className="space-y-6">
            {deal.steps.map((step, index) => {
              const status = getStepStatus(step);
              const isLast = index === deal.steps.length - 1;
              
              return (
                <div key={step.id} className="relative">
                  <div className="flex items-start gap-4">
                    <div className="relative flex flex-col items-center">
                      {getStepIcon(step)}
                      {!isLast && (
                        <div 
                          className={`w-0.5 h-12 mt-2 ${
                            status === 'completed' 
                              ? 'bg-[hsl(var(--success))]' 
                              : 'bg-border'
                          }`}
                        />
                      )}
                    </div>
                    
                    <div className="flex-1 pt-0.5">
                      <div className="flex items-center justify-between mb-1">
                        <p className={`text-sm font-medium ${
                          status === 'completed' 
                            ? 'text-[hsl(var(--success))]' 
                            : status === 'active'
                            ? 'text-foreground'
                            : 'text-muted-foreground'
                        }`}>
                          {t(`deal.step${step.id}`)}
                        </p>
                        {status === 'active' && (
                          <Badge variant="outline" className="border-primary text-primary bg-primary/5 text-xs">
                            {t('deal.current')}
                          </Badge>
                        )}
                      </div>
                      {step.timestamp && (
                        <p className="text-xs text-muted-foreground">
                          {new Date(step.timestamp).toLocaleString()}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Current Instructions */}
        <Card className="p-6 card-elevated border-border/50 bg-card">
          <div className="flex items-start gap-3">
            {canTakeAction() ? (
              <AlertCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
            ) : (
              <Clock className="w-5 h-5 text-[hsl(var(--waiting))] flex-shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <h3 className="text-sm font-medium text-foreground mb-2">
                {canTakeAction() ? t('deal.actionRequired') : t('deal.waiting')}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {getInstructions()}
              </p>
            </div>
          </div>
        </Card>

        {/* Action Button */}
        {canTakeAction() && (
          <div className="pt-2">
            <Button
              onClick={handleAction}
              className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-medium interactive focus-ring"
              size="lg"
            >
              {getActionLabel()}
            </Button>
          </div>
        )}

        {/* Safety Notice */}
        <div className="bg-muted/20 rounded-lg p-4 border border-border/50">
          <p className="text-xs text-muted-foreground leading-relaxed">
            {t('deal.irreversibleNotice')}
          </p>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="bg-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground">{t('deal.confirmAction')}</DialogTitle>
            <DialogDescription className="text-muted-foreground leading-relaxed">
              {t('deal.confirmActionDesc')}
            </DialogDescription>
          </DialogHeader>
          
          <div className="bg-muted/30 rounded-lg p-4 my-4">
            <p className="text-sm text-foreground font-medium mb-1">{actionType}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              {t('deal.acknowledgeStep')}
            </p>
          </div>

          <DialogFooter className="flex-col sm:flex-row gap-2">
            <Button
              variant="outline"
              onClick={() => setShowConfirmDialog(false)}
              className="w-full sm:w-auto bg-transparent border-border hover:bg-muted text-foreground interactive focus-ring"
            >
              {t('common.cancel')}
            </Button>
            <Button
              onClick={handleConfirmAction}
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground interactive focus-ring"
            >
              {t('common.confirm')}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
