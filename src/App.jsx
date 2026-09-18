import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthProvider";
import { useAuth } from "./hooks/useAuth";
import PreLogin from "./pages/Home/PreLogin";
import PostLogin from "./pages/Home/PostLogin";
import Login from "./pages/Login";
import Account from "./pages/Account";
import XferBank from "./pages/Transfer/xferBank";
import XferAmount from "./pages/Transfer/xferAmount";
import XferDone from "./pages/Transfer/xferDone";
import FX from "./pages/Exchange/FX";
import RemitBank from "./pages/Exchange/RemitBank";
import RemitAmount from "./pages/Exchange/RemitAmount";
import RemitCheck from "./pages/Exchange/RemitCheck";
import RemitDone from "./pages/Exchange/RemitDone";
import StayReg from "./pages/StayReg";
import StayChat from "./pages/StayChat";

function HomeRoute() {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? <PostLogin /> : <PreLogin />;
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />

          <Route path="/transfer" element={<XferBank />} />
          <Route path="/transfer/amount" element={<XferAmount />} />
          <Route path="/transfer/done" element={<XferDone />} />

          <Route path="/exchange" element={<FX />} />
          <Route path="/remit" element={<RemitBank />} />
          <Route path="/remit/amount" element={<RemitAmount />} />
          <Route path="/remit/check" element={<RemitCheck />} />
          <Route path="/remit/done" element={<RemitDone />} />

          <Route path="/stay-registration" element={<StayReg />} />
          <Route path="/stay-chat" element={<StayChat />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
