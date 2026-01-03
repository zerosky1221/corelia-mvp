import { useNavigate } from 'react-router-dom';
import { useDeal } from '@/context/DealContext';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ArrowLeft, CheckCircle2, Clock } from 'lucide-react';

export default function DealHistoryScreen() {
  const navigate = useNavigate();
  const { deals } = useDeal();

  const completedDeals = deals.filter(deal => deal.status === 'completed');
  const activeDeals = deals.filter(deal => deal.status !== 'completed');

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-2xl mx-auto px-4 py-4">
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
              <h1 className="text-xl font-medium text-foreground">Deal History</h1>
              <p className="text-xs text-muted-foreground">
                {deals.length} total deals
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
        {/* Active Deals */}
        {activeDeals.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <Clock className="w-4 h-4 text-[hsl(var(--waiting))]" />
              Active Deals
            </h2>
            <div className="space-y-3">
              {activeDeals.map((deal) => (
                <Card
                  key={deal.id}
                  onClick={() => navigate(`/deal/${deal.id}`)}
                  className="p-4 card-elevated border-border/50 hover:border-primary/30 cursor-pointer interactive group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-medium text-foreground truncate group-hover:text-primary transition-colors mb-1">
                        {deal.asset.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        Step {deal.currentStep} of {deal.totalSteps}
                      </p>
                      <Badge 
                        variant="secondary" 
                        className="bg-[hsl(var(--waiting))]/10 text-[hsl(var(--waiting))] border-0 text-xs"
                      >
                        In Progress
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-medium text-foreground tabular-nums">
                        ${deal.asset.price.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {new Date(deal.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Completed Deals */}
        {completedDeals.length > 0 && (
          <div>
            <h2 className="text-sm font-medium text-foreground mb-3 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-[hsl(var(--success))]" />
              Completed Deals
            </h2>
            <div className="space-y-3">
              {completedDeals.map((deal) => (
                <Card
                  key={deal.id}
                  onClick={() => navigate(`/completion/${deal.id}`)}
                  className="p-4 card-elevated border-border/50 hover:border-primary/30 cursor-pointer interactive group"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-base font-medium text-foreground truncate group-hover:text-primary transition-colors mb-1">
                        {deal.asset.name}
                      </h3>
                      <p className="text-sm text-muted-foreground mb-2">
                        {deal.asset.category}
                      </p>
                      <Badge 
                        variant="secondary" 
                        className="bg-[hsl(var(--success))]/10 text-[hsl(var(--success))] border-0 text-xs"
                      >
                        Completed
                      </Badge>
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-medium text-foreground tabular-nums">
                        ${deal.asset.price.toLocaleString()}
                      </div>
                      <div className="text-xs text-muted-foreground mt-0.5">
                        {new Date(deal.completedAt || deal.updatedAt).toLocaleDateString()}
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        )}

        {/* Empty State */}
        {deals.length === 0 && (
          <Card className="p-12 text-center card-elevated border-border/50">
            <p className="text-muted-foreground mb-4">No deals yet</p>
            <Button
              onClick={() => navigate('/marketplace')}
              className="bg-primary hover:bg-primary/90 text-primary-foreground interactive focus-ring"
            >
              Browse Marketplace
            </Button>
          </Card>
        )}
      </div>
    </div>
  );
}
