'use client';

import { useState } from 'react';
import styles from './page.module.css';

export default function TestAPIPage() {
  const [results, setResults] = useState<any>({});
  const [loading, setLoading] = useState<string | null>(null);

  const runTest = async (testName: string, testFn: () => Promise<any>) => {
    setLoading(testName);
    try {
      const result = await testFn();
      setResults((prev: any) => ({ ...prev, [testName]: { success: true, data: result } }));
    } catch (error: any) {
      setResults((prev: any) => ({ ...prev, [testName]: { success: false, error: error.message } }));
    }
    setLoading(null);
  };

  const tests = {
    'Database Connection': async () => {
      const res = await fetch('/api/seed');
      return await res.json();
    },
    'Get All Products': async () => {
      const res = await fetch('/api/products');
      return await res.json();
    },
    'Get Categories': async () => {
      const res = await fetch('/api/categories');
      return await res.json();
    },
    'Get Featured Products': async () => {
      const res = await fetch('/api/products?featured=true');
      return await res.json();
    },
    'Search Products': async () => {
      const res = await fetch('/api/products?search=bat');
      return await res.json();
    },
    'Filter by Category': async () => {
      const res = await fetch('/api/products?category=cricket');
      return await res.json();
    },
    'Get Product by Slug': async () => {
      const res = await fetch('/api/products/premium-english-willow-cricket-bat');
      return await res.json();
    },
    'Current User (Logged Out)': async () => {
      const res = await fetch('/api/auth/me');
      return await res.json();
    }
  };

  const runAllTests = async () => {
    for (const [testName, testFn] of Object.entries(tests)) {
      await runTest(testName, testFn);
      await new Promise(resolve => setTimeout(resolve, 500));
    }
  };

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <h1>API Backend Testing Dashboard</h1>
        <p className={styles.subtitle}>Test all backend connections and API endpoints</p>

        <div className={styles.actions}>
          <button onClick={runAllTests} className={styles.primaryBtn} disabled={loading !== null}>
            {loading ? 'Testing...' : 'Run All Tests'}
          </button>
        </div>

        <div className={styles.tests}>
          {Object.entries(tests).map(([testName, testFn]) => (
            <div key={testName} className={styles.testCard}>
              <div className={styles.testHeader}>
                <h3>{testName}</h3>
                <button
                  onClick={() => runTest(testName, testFn)}
                  disabled={loading === testName}
                  className={styles.testBtn}
                >
                  {loading === testName ? 'Testing...' : 'Test'}
                </button>
              </div>

              {results[testName] && (
                <div className={`${styles.result} ${results[testName].success ? styles.success : styles.error}`}>
                  <div className={styles.resultHeader}>
                    <span className={styles.status}>
                      {results[testName].success ? '✅ PASS' : '❌ FAIL'}
                    </span>
                  </div>
                  <pre className={styles.resultData}>
                    {JSON.stringify(results[testName].data || results[testName].error, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className={styles.info}>
          <h2>Connection Status</h2>
          <div className={styles.statusGrid}>
            <div className={styles.statusCard}>
              <h4>MongoDB</h4>
              <p className={styles.statusIndicator}>
                {results['Database Connection']?.success ? '🟢 Connected' : '⚪ Not Tested'}
              </p>
            </div>
            <div className={styles.statusCard}>
              <h4>JWT Auth</h4>
              <p className={styles.statusIndicator}>⚪ Test login to verify</p>
            </div>
            <div className={styles.statusCard}>
              <h4>Products API</h4>
              <p className={styles.statusIndicator}>
                {results['Get All Products']?.success ? '🟢 Working' : '⚪ Not Tested'}
              </p>
            </div>
            <div className={styles.statusCard}>
              <h4>Categories API</h4>
              <p className={styles.statusIndicator}>
                {results['Get Categories']?.success ? '🟢 Working' : '⚪ Not Tested'}
              </p>
            </div>
          </div>
        </div>

        <div className={styles.endpoints}>
          <h2>Available Endpoints</h2>
          <div className={styles.endpointList}>
            <div className={styles.endpoint}>
              <span className={styles.method}>GET</span>
              <span>/api/products</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>GET</span>
              <span>/api/products/[slug]</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>GET</span>
              <span>/api/categories</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>POST</span>
              <span>/api/auth/signup</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>POST</span>
              <span>/api/auth/login</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>POST</span>
              <span>/api/auth/logout</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>GET</span>
              <span>/api/auth/me</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>GET</span>
              <span>/api/cart</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>POST</span>
              <span>/api/cart</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>DELETE</span>
              <span>/api/cart</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>GET</span>
              <span>/api/orders</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>POST</span>
              <span>/api/orders</span>
            </div>
            <div className={styles.endpoint}>
              <span className={styles.method}>GET</span>
              <span>/api/seed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
