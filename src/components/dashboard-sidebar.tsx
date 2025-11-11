'use client';

import {
  SidebarHeader,
  SidebarContent,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { UseRandomForestReturn } from '@/hooks/use-random-forest';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Checkbox } from '@/components/ui/checkbox';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip';
import { HelpCircle } from 'lucide-react';
import { ThemeToggle }from '@/components/theme-toggle';

interface DashboardSidebarProps {
  state: UseRandomForestReturn['state'];
  actions: UseRandomForestReturn['actions'];
  status: UseRandomForestReturn['status'];
  datasetHeaders: string[];
  availableDatasets: string[];
}

export function DashboardSidebar({ state, actions, status, datasetHeaders, availableDatasets }: DashboardSidebarProps) {
  const isTraining = status === 'loading';
  
  return (
    <>
      <SidebarHeader>
        <h2 className="text-xl font-semibold">Random Forest Controls</h2>
        <Alert>
            <AlertDescription>
              Adjust parameters and retrain the model to see how it affects performance.
            </AlertDescription>
        </Alert>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          <SidebarMenuItem>
            <div className="p-2 space-y-4">
              <div className="space-y-2">
                <Label htmlFor="dataset">Dataset</Label>
                <Select
                  value={state.datasetName}
                  onValueChange={actions.setDataset}
                  disabled={isTraining}
                >
                  <SelectTrigger id="dataset">
                    <SelectValue placeholder="Select dataset" />
                  </SelectTrigger>
                  <SelectContent>
                    {availableDatasets.map((name) => (
                      <SelectItem key={name} value={name}>
                        {name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="n_estimators">Number of Trees: {state.n_estimators}</Label>
                <Slider
                  id="n_estimators"
                  min={1}
                  max={150}
                  step={1}
                  value={[state.n_estimators]}
                  onValueChange={(value) => actions.setN_estimators(value[0])}
                  disabled={isTraining}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="max_depth">Max Tree Depth: {state.max_depth || 'None'}</Label>
                <Slider
                  id="max_depth"
                  min={1}
                  max={30}
                  step={1}
                  value={[state.max_depth || 30]}
                  onValueChange={(value) => actions.setMax_depth(value[0] === 30 ? null : value[0])}
                  disabled={isTraining}
                />
              </div>

              <div className="space-y-2">
                <div className="flex items-center gap-2">
                    <Label>Features</Label>
                    <Tooltip>
                        <TooltipTrigger asChild>
                            <HelpCircle className="h-4 w-4 text-muted-foreground cursor-help" />
                        </TooltipTrigger>
                        <TooltipContent>
                            <p className="max-w-xs">Select the features to be used for training the model. The target column is excluded by default.</p>
                        </TooltipContent>
                    </Tooltip>
                </div>
                <ScrollArea className="h-48 rounded-md border p-2">
                  <div className="space-y-2">
                    {datasetHeaders.filter(h => h !== state.targetColumn).map(header => (
                      <div key={header} className="flex items-center gap-2">
                        <Checkbox
                          id={`feature-${header}`}
                          checked={state.selectedFeatures.includes(header)}
                          onCheckedChange={(checked) => {
                            if (checked) {
                              actions.setSelectedFeatures([...state.selectedFeatures, header]);
                            } else {
                              actions.setSelectedFeatures(state.selectedFeatures.filter(f => f !== header));
                            }
                          }}
                          disabled={isTraining}
                        />
                        <label htmlFor={`feature-${header}`} className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                          {header}
                        </label>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>
            </div>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarContent>
      <SidebarSeparator />
      <SidebarFooter className='flex-col-reverse items-center justify-between gap-4'>
        <div className='flex w-full items-center justify-between'>
            <Button onClick={() => actions.trainBaselineModel()} disabled={isTraining} variant="outline" size="sm">
              Reset to Baseline
            </Button>
            <ThemeToggle />
        </div>
        <Button onClick={() => actions.trainModel()} disabled={isTraining} className="w-full">
          {isTraining ? 'Training...' : 'Train Model'}
        </Button>
      </SidebarFooter>
    </>
  );
}
