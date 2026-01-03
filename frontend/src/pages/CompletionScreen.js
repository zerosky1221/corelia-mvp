import { useParams, useNavigate } from 'react-router-dom';
import { useDeal } from '@/context/DealContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CheckCircle2, Shield } from 'lucide-react';

export default function CompletionScreen() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { getDealById } = useDeal();
  const deal = getDealById(id);

  if (!deal) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-foreground">Deal not found</p>
          <Button onClick={() => navigate('/marketplace')} className="mt-4">
            Back to Marketplace
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6 animate-slide-up">
        {/* Success Icon */}
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-[hsl(var(--success))]/10 border-2 border-[hsl(var(--success))]/20 mb-4">
            <CheckCircle2 className="w-10 h-10 text-[hsl(var(--success))]" strokeWidth={1.5} />
          </div>
          <h1 className="text-2xl font-medium text-foreground mb-2">
            Deal Completed
          </h1>
          <p className="text-sm text-muted-foreground">
            Transaction completed safely through Corelia protection
          </p>
        </div>

        {/* Deal Summary */}
        <Card className="p-6 card-elevated border-border/50 space-y-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Asset</p>
            <p className="text-lg text-foreground font-medium">{deal.asset.name}</p>
            <p className="text-sm text-muted-foreground">{deal.asset.category}</p>
          </div>

          <Separator className="bg-border" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Amount</p>
              <p className="text-xl text-foreground font-medium tabular-nums">
                ${deal.asset.price.toLocaleString()}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Deal ID</p>
              <p className="text-sm text-foreground font-mono">
                {deal.id.split('-')[1]}
              </p>
            </div>
          </div>

          <Separator className="bg-border" />

          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Buyer</p>
              <p className="text-sm text-foreground font-medium">{deal.buyer}</p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">Seller</p>
              <p className="text-sm text-foreground font-medium">{deal.seller}</p>
            </div>
          </div>

          <Separator className="bg-border" />

          <div>
            <p className="text-xs text-muted-foreground mb-1">Completed At</p>
            <p className="text-sm text-foreground">
              {new Date(deal.completedAt || deal.updatedAt).toLocaleString('en-US', {
                dateStyle: 'medium',
                timeStyle: 'short',
              })}
            </p>
          </div>
        </Card>

        {/* Safety Message */}
        <Card className="p-5 card-elevated border-border/50 bg-card">
          <div className="flex items-start gap-3">
            <Shield className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-sm text-foreground font-medium mb-1">
                Protected Transaction
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                This deal was completed through Corelia's secure escrow system. 
                Both parties confirmed all steps of the transfer.
              </p>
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
            Back to Marketplace
          </Button>
          
          <Button
            onClick={() => navigate('/history')}
            variant="outline"
            className="w-full h-12 bg-transparent border-border hover:bg-card text-foreground font-normal interactive focus-ring"
            size="lg"
          >
            View Deal History
          </Button>
        </div>
      </div>
    </div>
  );
}
