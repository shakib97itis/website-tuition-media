import {Fragment} from 'react';
import {createRoot} from 'react-dom/client';
import './index.css';
import {Provider} from 'react-redux';
import store, {persistor} from './redux/store';
import {PersistGate} from 'redux-persist/integration/react';
import {RouterProvider} from 'react-router-dom';
import router from './routers';
import AppThemeProvider from './theme/AppThemeProvider';

createRoot(document.getElementById('root')!).render(
  <Fragment>
    <Provider store={store}>
      <AppThemeProvider>
        <PersistGate loading={null} persistor={persistor}>
          <RouterProvider router={router} />
        </PersistGate>
      </AppThemeProvider>
    </Provider>
  </Fragment>,
);
