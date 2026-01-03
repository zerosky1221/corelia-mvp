import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useDeal } from '@/context/DealContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { toast } from 'sonner';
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
  const { getDealById, updateDealStep, completeDeal, userRole } = useDeal();
  const deal = getDealById(id);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [actionType, setActionType] = useState(''); // Type of action to confirm

  useEffect(() => {
    if (!deal) {
      navigate('/marketplace');
    }
  }, [deal, navigate]);

  if (!deal) {
    return null;
  }

  const currentStepData = deal.steps[deal.currentStep - 1];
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
      return 'Deal completed successfully. Both parties have confirmed the transfer.';
    }

    if (deal.status === 'disputed') {
      return 'This deal is under review by Corelia protection system. Please wait for resolution.';
    }

    switch (deal.currentStep) {
      case 1:
        return isBuyer
          ? 'Waiting for seller to lock the asset in escrow. You will be notified when ready.'
          : 'Please confirm that you have locked the asset in escrow. This protects both parties.';
      case 2:
        return isBuyer
          ? 'Send payment to the seller and confirm when completed. Asset remains in escrow.'
          : 'Waiting for buyer to send payment. Asset is safely locked in escrow.';
      case 3:
        return isBuyer
          ? 'Waiting for seller to confirm payment receipt. The transfer will proceed after confirmation.'
          : 'Please confirm that you have received the payment from the buyer.';
      case 4:
        return isBuyer
          ? 'Confirm receipt of the asset to complete the deal.'
          : 'Waiting for buyer to confirm asset receipt. Deal is almost complete.';
      default:
        return 'Processing...';
    }
  };

  const canTakeAction = () => {
    if (deal.status === 'completed' || deal.status === 'disputed') return false;
    
    switch (deal.currentStep) {
      case 1:
        return !isBuyer; // Only seller can lock asset
      case 2:
        return isBuyer; // Only buyer can confirm payment
      case 3:
        return !isBuyer; // Only seller can confirm payment received
      case 4:
        return isBuyer; // Only buyer can confirm asset received
      default:
        return false;
    }
  };

  const getActionLabel = () => {
    switch (deal.currentStep) {
      case 1:
        return 'Confirm Asset Locked';
      case 2:
        return 'Confirm Payment Sent';
      case 3:
        return 'Confirm Payment Received';
      case 4:
        return 'Confirm Asset Received';
      default:
        return 'Continue';
    }
  };

  const handleAction = () => {
    setActionType(getActionLabel());
    setShowConfirmDialog(true);
  };

  const handleConfirmAction = () => {
    if (deal.currentStep === 4) {
      completeDeal(deal.id);
      toast.success('Deal completed successfully', {
        description: 'Asset has been transferred safely.',
      });
      setTimeout(() => {
        navigate(`/completion/${deal.id}`);
      }, 500);
    } else {
      updateDealStep(deal.id, deal.currentStep, 'completed');
      toast.success('Step completed', {
        description: 'Moving to next step...',
      });
    }
    setShowConfirmDialog(false);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-medium text-foreground">Deal in Progress</h1>
              <p className="text-xs text-muted-foreground">Step {deal.currentStep} of {deal.totalSteps}</p>
            </div>
            <Badge 
              variant="secondary" 
              className="bg-[hsl(var(--waiting))]/10 text-[hsl(var(--waiting))] border-0"
            >
              Active
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Deal Parties */}
        <Card className="p-6 card-elevated border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-4">Deal Parties</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Buyer</p>
              <p className="text-sm text-foreground font-medium">
                {deal.buyer}
                {isBuyer && <span className="text-primary ml-1">(You)</span>}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Seller</p>
              <p className="text-sm text-foreground font-medium">
                {deal.seller}
                {!isBuyer && <span className="text-primary ml-1">(You)</span>}
              </p>
            </div>
          </div>
          
          <Separator className="bg-border my-4" />
          
          <div>
            <p className="text-xs text-muted-foreground mb-1">Asset</p>
            <p className="text-base text-foreground font-medium">{deal.asset.name}</p>
            <p className="text-sm text-muted-foreground mt-0.5">{deal.asset.category}</p>
          </div>
          
          <Separator className="bg-border my-4" />
          
          <div className="flex items-baseline justify-between">
            <p className="text-xs text-muted-foreground">Deal Amount</p>
            <p className="text-xl text-foreground font-medium tabular-nums">
              ${deal.asset.price.toLocaleString()}
            </p>
          </div>
        </Card>

        {/* Progress Timeline */}
        <Card className="p-6 card-elevated border-border/50">
          <h3 className="text-sm font-medium text-foreground mb-6">Deal Progress</h3>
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
                          {step.label}
                        </p>
                        {status === 'active' && (
                          <Badge variant="outline" className="border-primary text-primary bg-primary/5 text-xs">
                            Current
                          </Badge>
                        )}
                      </div>
                      {step.timestamp && (
                        <p className="text-xs text-muted-foreground">
                          Completed {new Date(step.timestamp).toLocaleString()}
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
                {canTakeAction() ? 'Action Required' : 'Waiting'}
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
            All actions are irreversible and protected by Corelia escrow. If any issues arise, 
            the deal can be reviewed by our protection system.
          </p>
        </div>
      </div>

      {/* Confirmation Dialog */}
      <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
        <DialogContent className="bg-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="text-foreground">Confirm Action</DialogTitle>
            <DialogDescription className="text-muted-foreground leading-relaxed">
              Are you sure you want to proceed with this action? This step cannot be undone.
            </DialogDescription>
          </DialogHeader>
          
          <div className="bg-muted/30 rounded-lg p-4 my-4">
            <p className="text-sm text-foreground font-medium mb-1">{actionType}</p>
            <p className="text-xs text-muted-foreground leading-relaxed">
              By confirming, you acknowledge that you have completed this step of the deal process.
            </p>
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
              onClick={handleConfirmAction}
              className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-primary-foreground interactive focus-ring"
            >
              Confirm
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
