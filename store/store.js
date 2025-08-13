import { configureStore, combineReducers } from '@reduxjs/toolkit';
import { useDispatch as useAppDispatch, useSelector as useAppSelector } from 'react-redux';
// import CustomizerReducer from './customizer/CustomizerSlice';
import counterReducer from './counterSlice';
import dashboardReducer from './dashboard/dashboard-slice';
import userReducer from './users/user-slice';
import notificationReducer from './notifications/notification-slice';
import shippingReducer from './shipping/shipping-slice';
import settingReducer from './settings/settings-slice';
import reportReducer from './reports/reports-slice';
import loanReducer from './loan/loanSlice'; // Uncomment if you have a loan slice
import paymentReducer from './payment/paymentSlice';

const rootReducer = combineReducers({
  // customizer: CustomizerReducer,
  counter: counterReducer,
  dashboard: dashboardReducer,
  user: userReducer,
  shipping: shippingReducer,
  notification: notificationReducer,
  setting: settingReducer,
  report: reportReducer,
  loan: loanReducer,
  payment: paymentReducer,
});

export const store = configureStore({
  reducer: rootReducer,
});

export const dispatch = store.dispatch;
export const useDispatch = () => useAppDispatch();
export const useSelector = useAppSelector;

export default store;
