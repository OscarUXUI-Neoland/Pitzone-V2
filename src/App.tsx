import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import AuthScreen from "./Auth";
import { supabase } from "./lib/supabase";
import StatusBar from "./StatusBar";

const A = "/assets";

const homeImages = {
  rally: `${A}/a2fe3.png`,
  rally2: `${A}/9d406.png`,
  rally3: `${A}/73228.png`,
  express: `${A}/1bf26.png`,
  tournaments: `${A}/905d5.png`,
  categories: ["91355.png", "8be59.png", "158dd.png", "70f6f.png"],
  equipment: ["7a537.png", "8baba.png", "d2407.png", "2676c.png", "d9469.png", "26bf7.png"],
};

const navIcons = ["d66f4.svg", "4af8f.svg", "59b26.svg", "32ece.svg", "7d4db.svg"];
const equipmentNames = ["Cascos", "Guantes", "Calzado", "Monos técnicos", "Piezas", "Sim Racing"];
const categoryNames = ["Karting", "Minibikes", "Quads", "Simuladores"];

type Screen = "home" | "activities" | "detail" | "login";

function AssetIcon({ name, alt = "", className = "" }: { name: string; alt?: string; className?: string }) {
  return <img className={className} src={`${A}/${name}`} alt={alt} />;
}

function Header({
  back,
  onBack,
  actions = true,
}: {
  back?: boolean;
  onBack?: () => void;
  actions?: boolean;
}) {
  return (
    <header className="topbar">
      {back ? (
        <button className="icon-button" onClick={onBack} aria-label="Volver">
          <span className="back-chevron" />
        </button>
      ) : (
        <AssetIcon name="fc463.svg" alt="PITZONE" className="brand-logo" />
      )}
      {actions && (
        <div className="topbar-actions">
          {!back && <AssetIcon name="60217.svg" alt="" className="topbar-icon" />}
          {back ? (
            <>
              <AssetIcon name="15586.svg" alt="Mensajes" className="topbar-icon" />
              <AssetIcon name="e36ed.svg" alt="Compartir" className="topbar-icon" />
            </>
          ) : (
            <>
              <AssetIcon name="77782.svg" alt="" className="topbar-icon" />
              <AssetIcon name="82950.svg" alt="Menú" className="topbar-icon" />
            </>
          )}
        </div>
      )}
    </header>
  );
}

function BottomNav({
  active,
  navigate,
}: {
  active: number;
  navigate: (screen: Screen, index: number) => void;
}) {
  const screens: Screen[] = ["home", "activities", "activities", "activities", "login"];
  const labels = ["Inicio", "Circuitos", "Campeonatos", "Cronómetro", "Perfil"];
  return (
    <nav className="bottom-nav">
      {navIcons.map((icon, index) => (
        <button
          className={`nav-action ${active === index ? "is-active" : ""}`}
          key={icon}
          onClick={() => navigate(screens[index], index)}
          aria-label={labels[index]}
        >
          <AssetIcon name={icon} className="nav-icon" />
        </button>
      ))}
    </nav>
  );
}

function Home({ navigate }: { navigate: (screen: Screen, index: number) => void }) {
  return (
    <div className="screen canvas">
      <div className="app-chrome">
        <StatusBar />
        <Header />
      </div>
      <main className="home-content">
        <section className="hero-scroll" aria-label="Eventos destacados">
          {[homeImages.rally2, homeImages.rally, homeImages.rally3].map((image, index) => (
            <button className="hero-card" key={image} onClick={() => navigate("activities", 1)}>
              <img src={image} alt="" />
              <span>{index === 1 ? "Rally Madrid 2025" : index === 0 ? "Karting Nocturno" : "Track Day Jarama"}</span>
            </button>
          ))}
        </section>

        <div className="page-grid home-stack">
          <section>
            <h2 className="section-title">Encuentra diferentes actividades</h2>
            <div className="activity-feature-grid">
              <button className="image-card" onClick={() => navigate("activities", 1)}>
                <img src={homeImages.express} alt="" />
                <span className="image-card-copy">
                  <strong>Carreras Express</strong>
                  <small>¿Ganas de correr? Encuentra rivales al instante</small>
                </span>
              </button>
              <button className="image-card" onClick={() => navigate("activities", 1)}>
                <img src={homeImages.tournaments} alt="" />
                <span className="image-card-copy">
                  <strong>Torneos</strong>
                  <small>Varias carreras. Una liga. Un campeón.</small>
                </span>
              </button>
            </div>
            <button className="info-banner">
              <span className="info-icon"><AssetIcon name="c296b.svg" /></span>
              <span>
                <strong>Consejos</strong>
                <small>Los mejores consejos de pilotaje, explicados por pilotos profesionales de distintas categorías.</small>
              </span>
            </button>
          </section>

          <section>
            <h2 className="section-title">Categorías</h2>
            <div className="horizontal-cards">
              {categoryNames.map((name, index) => (
                <button className="category-card" key={name}>
                  <img src={`${A}/${homeImages.categories[index]}`} alt="" />
                  <span>{name}</span>
                </button>
              ))}
            </div>
          </section>

          <section>
            <h2 className="section-title">Equipamiento</h2>
            <button className="info-banner">
              <span className="info-icon"><AssetIcon name="c296b.svg" /></span>
              <span>
                <strong>Pásate a Premium</strong>
                <small>Lleva tu pilotaje al siguiente nivel con herramientas avanzadas y beneficios exclusivos.</small>
              </span>
            </button>
            <div className="equipment-grid">
              {equipmentNames.map((name, index) => (
                <button className="equipment-card" key={name}>
                  <img src={`${A}/${homeImages.equipment[index]}`} alt="" />
                  <strong>{name}</strong>
                </button>
              ))}
            </div>
          </section>
        </div>
      </main>
      <BottomNav active={0} navigate={navigate} />
    </div>
  );
}

const activities = [
  ["martes, 25 de noviembre | 20:15", "Semiprofesional", "3,4 - 4,4", "Rotax 2T", "4/10 pilotos", "Tandas x2", "Karting Ángel Burgueño", "56km | Madrid", "80€", "20min"],
  ["martes, 25 de noviembre | 18:30", "Principiante", "0,7 - 1,7", "Honda 4T RT10", "7/10 pilotos", "Tandas x2", "Karting Ángel Burgueño", "56km | Madrid", "35€", "20min"],
  ["miércoles, 26 de noviembre | 17:00", "Principiante", "0,2 - 0,8", "Sodikart RT10", "2/10 pilotos", "Tandas x1", "Karting Carlos Sainz", "24km | Madrid", "22€", "20min"],
  ["miércoles, 26 de noviembre | 21:45", "Competitivo", "2,1 - 2,8", "Honda 4T RT10", "5/10 pilotos", "Mini GP3", "Karting Ángel Burgueño", "56km | Madrid", "63€", "30min"],
];

function Stat({ icon, children }: { icon: string; children: React.ReactNode }) {
  return (
    <span className="activity-stat">
      <AssetIcon name={icon} />
      {children}
    </span>
  );
}

function ActivityCard({ data, onClick }: { data: string[]; onClick: () => void }) {
  return (
    <button className="lobby-card" onClick={onClick}>
      <strong className="lobby-title">{data[0]}</strong>
      <span className="lobby-body">
        <span className="stat-row">
          <Stat icon="2bc17.svg">{data[1]}</Stat>
          <Stat icon="6d8b3.svg">{data[2]}</Stat>
        </span>
        <span className="stat-row">
          <Stat icon="354cf.svg">{data[3]}</Stat>
          <Stat icon="d1dd6.svg">{data[4]}</Stat>
          <Stat icon="f6222.svg">{data[5]}</Stat>
        </span>
      </span>
      <span className="lobby-footer">
        <span><span>{data[6]}</span><small>{data[7]}</small></span>
        <span className="price"><strong>{data[8]}</strong><small>{data[9]}</small></span>
      </span>
    </button>
  );
}

function Activities({ navigate }: { navigate: (screen: Screen, index: number) => void }) {
  return (
    <div className="screen canvas">
      <div className="app-chrome">
        <StatusBar />
        <Header back onBack={() => navigate("home", 0)} />
      </div>
      <main className="activities-content">
        <div className="filters-head page-grid">
          <div className="title-filter-row">
            <h1>Crea planes o únete a diferentes actividades</h1>
            <AssetIcon name="3e1d3.svg" className="filter-icon" alt="Filtros" />
          </div>
          <div className="filter-scroll">
            {["Categoría", "Ubicación", "Fecha y hora", "Precio"].map((filter, index) => (
              <button className={`filter-chip ${index === 0 ? "selected" : ""}`} key={filter}>
                {filter}<AssetIcon name={index === 0 ? "5fd83.svg" : "4459c.svg"} />
              </button>
            ))}
          </div>
        </div>
        <div className="page-grid activity-list">
          <div>
            <h2 className="section-title compact">Para tu nivel</h2>
            <p className="section-subtitle">Estas actividades reflejan tu búsqueda y nivel</p>
          </div>
          {activities.map((item) => <ActivityCard data={item} key={item[0]} onClick={() => navigate("detail", 1)} />)}
        </div>
      </main>
      <button className="create-fab"><span>＋</span> Crear actividad</button>
      <BottomNav active={1} navigate={navigate} />
    </div>
  );
}

const drivers = [
  ["Pedro32", "2,4", "9247e.png"],
  ["AlvaroTT", "2,8", "e0d3c.png"],
  ["MMaria", "2,3", "792d9.png"],
  ["Quokka", "2,1", "9a7f2.png"],
  ["Ana", "2,9", "7e499.png"],
  ["Mcqueen", "2,1", "352d7.png"],
  ["ElNano", "2,6", "5cab3.png"],
];

function Detail({ navigate }: { navigate: (screen: Screen, index: number) => void }) {
  const [joined, setJoined] = useState(false);
  return (
    <div className="screen canvas detail-screen">
      <div className="app-chrome">
        <StatusBar />
        <Header back onBack={() => navigate("activities", 1)} />
      </div>
      <div className="checkered-ribbon" />
      <main className="page-grid detail-content">
        <section className="detail-card session-summary">
          <AssetIcon name="cf103.svg" />
          <div><strong>KARTING</strong><span>Miércoles, 26 de noviembre | 21:45</span></div>
          <div className="session-facts">
            <span><small>Nivel</small><strong>2,1- 2,8</strong></span>
            <span><small>Kart</small><strong>Honda 4T RT10</strong></span>
            <span><small>Precio</small><strong>63€</strong></span>
          </div>
        </section>
        <section className="detail-card access-row">
          <span><AssetIcon name="f5f97.svg" /> Sala pública</span>
          <span><AssetIcon name="61ad2.svg" /> Circuito reservado</span>
        </section>
        <section className="detail-card pilots-card">
          <h2>Pilotos</h2>
          <div className="pilots-grid">
            {drivers.map(([name, rating, image]) => (
              <div className="driver" key={name}>
                <img src={`${A}/${image}`} alt="" />
                <span>{name}</span>
                <small>{rating}</small>
              </div>
            ))}
            {[0, 1, 2].map((slot) => (
              <button className="join-driver" key={slot} onClick={() => setJoined(true)}>
                <span>＋</span><small>{joined ? "Unido" : "Unirse"}</small>
              </button>
            ))}
          </div>
        </section>
        <section className="detail-card venue-card">
          <AssetIcon name="afc90.svg" />
          <div><strong>Karting Ángel Burgueño</strong><small>Salida 47 A1, KM 45.800 de la vía de servicio</small><button>Más información <span>›</span></button></div>
          <span className="route-action"><AssetIcon name="230b3.svg" /></span>
        </section>
        <h2 className="detail-heading">Información</h2>
      </main>
      <div className="reserve-bar"><button onClick={() => setJoined(true)}>{joined ? "Plaza reservada" : "Reservar plaza - 65€"}</button></div>
    </div>
  );
}

export default function App() {
  const [screen, setScreen] = useState<Screen>("login");
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session);
      setAuthReady(true);
      if (data.session) setScreen("home");
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, nextSession) => {
      setSession(nextSession);
      setAuthReady(true);
      if (!nextSession) setScreen("login");
    });

    return () => subscription.unsubscribe();
  }, []);

  const navigate = (next: Screen, _index: number) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!authReady) {
    return <div className="auth-loading" aria-label="Cargando" />;
  }
  if (!session && screen !== "login") {
    return (
      <AuthScreen
        session={null}
        onAuthenticated={() => navigate("home", 0)}
      />
    );
  }
  if (screen === "activities") return <Activities navigate={navigate} />;
  if (screen === "detail") return <Detail navigate={navigate} />;
  if (screen === "login") {
    return (
      <AuthScreen
        session={session}
        onAuthenticated={() => navigate("home", 0)}
      />
    );
  }
  return <Home navigate={navigate} />;
}
