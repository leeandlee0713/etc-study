import React from 'react';
import ReactDOM from 'react-dom/client';
import {Skeleton} from './components/ui';
const App=React.lazy(()=>import('./App'));
import {StoreProvider} from './lib/store';
import './styles.css';
class ErrorBoundary extends React.Component<{children:React.ReactNode},{error:boolean}>{state={error:false};static getDerivedStateFromError(){return {error:true};}render(){if(this.state.error)return <main className="lock-screen"><div className="card stack"><h1>화면을 다시 열어 주세요.</h1><p>표시 중 오류가 발생했습니다. 저장된 자료는 삭제하지 않았습니다.</p><button className="button button-primary" onClick={()=>location.reload()}>다시 불러오기</button></div></main>;return this.props.children;}}
const container=document.getElementById('root')! as HTMLElement & {studyReactRoot?:ReturnType<typeof ReactDOM.createRoot>};
const root=container.studyReactRoot??(container.studyReactRoot=ReactDOM.createRoot(container));
root.render(<React.StrictMode><ErrorBoundary><StoreProvider><React.Suspense fallback={<main className="shell stack" style={{paddingBlock:'var(--space-8)'}}><h1>ETC STUDY.</h1><p className="muted">나의 서재를 불러오는 중입니다.</p><Skeleton lines={5}/></main>}><App/></React.Suspense></StoreProvider></ErrorBoundary></React.StrictMode>);
