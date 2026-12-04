// Initialize ContextSingleton for the openshift console
import * as React from 'react';
import { ContextSingleton } from '../utils/context';

ContextSingleton.init('openshift-console-plugin');

// No-op pass-through: the point is only that this module is loaded and mounted
// at the Console app root, gating all plugin pages (see DetectContext).
export const useInitValue = () => undefined;
export const InitProvider: React.FC<{ children?: React.ReactNode }> = props => <>{props.children}</>;
