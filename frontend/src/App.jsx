import Layout from '@/components/layout/Layout'
import useStore from '@/store/useStore'
import Dashboard from '@/pages/Dashboard'
import Projects from '@/pages/Projects'
import Insights from '@/pages/Insights'
import About from '@/pages/About'

const PAGES = {
  dashboard: Dashboard,
  projects: Projects,
  insights: Insights,
  about: About,
}

export default function App() {
  const activePage = useStore((s) => s.activePage)
  const PageComponent = PAGES[activePage] || Dashboard

  return (
    <Layout pageKey={activePage}>
      <PageComponent />
    </Layout>
  )
}
