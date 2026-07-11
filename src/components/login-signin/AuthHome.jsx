import { useState } from "react";
import { useNavigate } from "react-router-dom";

// ─── Shared ───────────────────────────────────────────────────────────────────

const BackButton = ({ onClick, label = "Volver" }) => (
  <button
    onClick={onClick}
    className="flex items-center gap-2 bg-black/5 border border-black/5 rounded-lg px-3 py-2 text-sm font-medium text-gray-600 hover:bg-white hover:text-brand-accent hover:border-brand-accent transition-all duration-300 mb-6"
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
    >
      <path d="M19 12H5M12 19l-7-7 7-7" />
    </svg>
    {label}
  </button>
);

const InputField = ({
  label,
  type = "text",
  id,
  placeholder,
  required,
  className = "",
}) => (
  <div className={`flex flex-col gap-1.5 text-left ${className}`}>
    <label htmlFor={id} className="text-sm text-gray-500 pl-1">
      {label}
    </label>
    <input
      type={type}
      id={id}
      placeholder={placeholder}
      required={required}
      className="bg-white/80 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-base outline-none focus:border-brand-accent focus:bg-white focus:shadow-[0_0_5px_rgba(8,145,178,0.2)] transition-all duration-300"
    />
  </div>
);

const Card = ({ children, className = "" }) => (
  <div
    className={`bg-white/50 backdrop-blur-xl border border-white/40 rounded-2xl px-8 py-10 shadow-[0_10px_25px_rgba(0,0,0,0.05)] text-center ${className}`}
  >
    {children}
  </div>
);

const LoginView = ({ onGoToRegister }) => {
  const [role, setRole] = useState("cliente");
  const navigate = useNavigate();

  return (
    <div className="w-full max-w-sm">
      <BackButton onClick={() => navigate("/")} label="Volver al inicio" />

      <Card>
        <h1 className="text-3xl font-semibold mb-5 text-brand-accent">
          Iniciar Sesión
        </h1>

        <div className="flex justify-center mb-6">
          <div className="relative flex bg-black/5 border border-black/10 rounded-full p-1 w-full max-w-xs overflow-hidden">
            <div
              className="absolute top-1 h-[calc(100%-8px)] w-[calc(50%-4px)] bg-white rounded-full shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.645,0.045,0.355,1)]"
              style={{
                transform:
                  role === "profesional" ? "translateX(100%)" : "translateX(0)",
              }}
            />
            <button
              onClick={() => setRole("cliente")}
              className={`flex-1 py-2.5 text-sm font-semibold z-10 transition-colors duration-300 ${role === "cliente" ? "text-brand-accent" : "text-gray-500"}`}
            >
              Cliente
            </button>
            <button
              onClick={() => setRole("profesional")}
              className={`flex-1 py-2.5 text-sm font-semibold z-10 transition-colors duration-300 ${role === "profesional" ? "text-brand-accent" : "text-gray-500"}`}
            >
              Profesional
            </button>
          </div>
        </div>

        <form className="flex flex-col gap-4">
          <InputField
            label="Email"
            type="email"
            id="email"
            placeholder="ejemplo@correo.com"
            required
          />

          {role === "profesional" && (
            <div className="flex flex-col gap-1.5 text-left animate-[fadeInDown_0.4s_ease]">
              <label className="text-sm text-gray-500 pl-1">CUIL/CUIT</label>
              <input
                type="text"
                placeholder="XX-XXXXXXXX-X"
                className="bg-white/80 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-base outline-none focus:border-brand-accent focus:bg-white transition-all duration-300"
              />
            </div>
          )}

          <InputField
            label="Contraseña"
            type="password"
            id="password"
            placeholder="••••••••"
            required
          />

          <div className="text-right -mt-2">
            <a
              href="#"
              className="text-xs text-gray-500 hover:text-brand-accent transition-colors"
            >
              ¿Olvidaste tu contraseña?
            </a>
          </div>

          <button
            type="submit"
            className="mt-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold py-3.5 rounded-xl uppercase tracking-widest text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(8,145,178,0.4)]"
          >
            Ingresar
          </button>
        </form>

        <p className="mt-6 text-sm text-gray-500">
          ¿No tenés cuenta?{" "}
          <button
            onClick={onGoToRegister}
            className="font-semibold text-brand-accent hover:text-brand-accent-hover ml-1 transition-colors"
          >
            Registrate aquí
          </button>
        </p>
      </Card>
    </div>
  );
};

const RoleSelectionView = ({ onBack, onSelectClient, onSelectPro }) => (
  <div className="w-full max-w-2xl">
    <BackButton onClick={onBack} label="Volver al login" />

    <h1 className="text-center text-4xl font-semibold text-gray-800 mb-10">
      Registrate como:
    </h1>

    <div className="flex gap-8 justify-center flex-wrap">
      <div
        onClick={onSelectClient}
        className="w-64 h-64 bg-white/40 backdrop-blur-xl border border-black/5 rounded-3xl flex flex-col justify-center items-center cursor-pointer p-5 shadow-[0_10px_20px_rgba(0,0,0,0.03)] transition-all duration-400 hover:-translate-y-2 hover:scale-103 hover:border-brand-accent hover:shadow-[0_15px_30px_rgba(8,145,178,0.15)] hover:bg-white/70 group"
      >
        <svg
          className="w-20 h-20 mb-5 text-gray-500 group-hover:text-brand-accent transition-colors duration-300"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M3 9.5L12 3l9 6.5V20a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V9.5z" />
          <path d="M9 21V12h6v9" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-800 group-hover:text-brand-accent transition-colors duration-300">
          Soy Cliente
        </h3>
      </div>

      <div
        onClick={onSelectPro}
        className="w-64 h-64 bg-white/40 backdrop-blur-xl border border-black/5 rounded-3xl flex flex-col justify-center items-center cursor-pointer p-5 shadow-[0_10px_20px_rgba(0,0,0,0.03)] transition-all duration-400 hover:-translate-y-2 hover:scale-103 hover:border-brand-primary hover:shadow-[0_15px_30px_rgba(30,41,59,0.15)] hover:bg-white/70 group"
      >
        <svg
          className="w-20 h-20 mb-5 text-gray-500 group-hover:text-brand-primary transition-colors duration-300"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        >
          <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.77 3.77z" />
        </svg>
        <h3 className="text-xl font-semibold text-gray-800 group-hover:text-brand-primary transition-colors duration-300">
          Soy Profesional
        </h3>
      </div>
    </div>
  </div>
);

const ClientRegisterView = ({ onBack }) => {
  const [clientType, setClientType] = useState("persona");

  return (
    <div className="w-full max-w-2xl">
      <BackButton onClick={onBack} label="Atrás" />

      <Card className="border-blue-500/20 shadow-[0_15px_35px_rgba(0,0,0,0.05),0_0_25px_rgba(0,114,255,0.05)]">
        <h2 className="text-3xl font-semibold mb-6 text-brand-accent">
          Registro de Cliente
        </h2>

        <form className="grid grid-cols-2 gap-x-5 gap-y-4 text-left">
          <InputField label="Nombre/s" type="text" required />
          <InputField label="Apellido/s" type="text" required />
          <InputField label="DNI" type="text" required />
          <InputField label="Calle" type="text" required />
          <InputField label="Altura" type="number" required />
          <InputField label="Código Postal" type="text" required />

          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-sm text-gray-500 pl-1">
              Tipo de vivienda
            </label>
            <select className="bg-white/80 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-base outline-none focus:border-brand-accent transition-all cursor-pointer">
              <option value="casa">Casa</option>
              <option value="departamento">Departamento</option>
              <option value="ph">PH</option>
              <option value="oficina">Oficina</option>
            </select>
          </div>

          <div className="col-span-2 flex flex-col gap-2">
            <label className="text-sm text-gray-500 pl-1">
              ¿Es Persona o Empresa?
            </label>
            <div className="flex gap-5">
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                <input
                  type="radio"
                  name="clientType"
                  value="persona"
                  checked={clientType === "persona"}
                  onChange={() => setClientType("persona")}
                />
                Persona Física
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                <input
                  type="radio"
                  name="clientType"
                  value="empresa"
                  checked={clientType === "empresa"}
                  onChange={() => setClientType("empresa")}
                />
                Empresa
              </label>
            </div>
          </div>

          {clientType === "empresa" && (
            <>
              <hr className="col-span-2 border-black/8 my-1" />
              <InputField label="Razón Social" type="text" required />
              <InputField label="CUIT Empresa (Opcional)" type="text" />
              <InputField
                label="Dirección Fiscal"
                type="text"
                required
                className="col-span-2"
              />
            </>
          )}

          <button
            type="submit"
            className="col-span-2 mt-2 bg-brand-accent hover:bg-brand-accent-hover text-white font-semibold py-3.5 rounded-xl uppercase tracking-widest text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(8,145,178,0.4)]"
          >
            Registrarse
          </button>
        </form>
      </Card>
    </div>
  );
};

// ─── Vista 4: Registro Profesional ───────────────────────────────────────────

const ProRegisterView = ({ onBack }) => {
  const [profession, setProfession] = useState("");
  const needsMatricula = ["electricista", "plomero", "arquitecto"].includes(
    profession,
  );

  const matriculaLabel = profession
    ? `Nro de Matrícula (${profession.charAt(0).toUpperCase() + profession.slice(1)})`
    : "Nro de Matrícula";

  return (
    <div className="w-full max-w-2xl">
      <BackButton onClick={onBack} label="Atrás" />

      <Card className="border-brand-primary/20 shadow-[0_15px_35px_rgba(0,0,0,0.05),0_0_25px_rgba(30,41,59,0.08)]">
        <h2 className="text-3xl font-semibold mb-6 text-brand-primary">
          Registro de Profesional
        </h2>

        <form className="grid grid-cols-2 gap-x-5 gap-y-4 text-left">
          <InputField label="Nombre/s" type="text" required />
          <InputField label="Apellido/s" type="text" required />
          <InputField
            label="CUIT"
            type="text"
            required
            placeholder="XX-XXXXXXXX-X"
          />

          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-sm text-gray-500 pl-1">
              Profesión / Especialidad
            </label>
            <select
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              className="bg-white/80 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-base outline-none focus:border-brand-accent transition-all cursor-pointer"
              required
            >
              <option value="">Seleccionar...</option>
              <option value="electricista">Electricista Matriculado</option>
              <option value="plomero">Plomero / Gasista</option>
              <option value="refrigeracion">Técnico en Refrigeración</option>
              <option value="arquitecto">Arquitecto / Maestro Mayor</option>
              <option value="otros">Otros Oficios</option>
            </select>
          </div>

          {needsMatricula && (
            <div className="flex flex-col gap-1.5 text-left">
              <label className="text-sm text-gray-500 pl-1">
                {matriculaLabel}
              </label>
              <input
                type="text"
                required
                className="bg-white/80 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 text-base outline-none focus:border-brand-accent transition-all"
              />
            </div>
          )}

          <div className="flex flex-col gap-1.5 text-left">
            <label className="text-sm text-gray-500 pl-1">Foto de Perfil</label>
            <input
              type="file"
              accept="image/*"
              className="bg-white/80 border border-gray-200 rounded-xl px-4 py-2 text-gray-900 text-base outline-none cursor-pointer"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm text-gray-500 pl-1">
              ¿Es Monotributista?
            </label>
            <div className="flex gap-5">
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                <input
                  type="radio"
                  name="monotributo"
                  value="si"
                  defaultChecked
                />{" "}
                Sí
              </label>
              <label className="flex items-center gap-2 cursor-pointer text-sm text-gray-800">
                <input type="radio" name="monotributo" value="no" /> No
              </label>
            </div>
          </div>

          <div className="col-span-2 flex flex-col gap-2">
            <label className="text-sm text-gray-500 pl-1">
              Facturación que emite (Podés marcar varias)
            </label>
            <div className="flex gap-5">
              {["A", "B", "C"].map((f) => (
                <label
                  key={f}
                  className="flex items-center gap-2 cursor-pointer text-sm text-gray-800"
                >
                  <input type="checkbox" value={f} /> Factura {f}
                </label>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="col-span-2 mt-2 bg-brand-primary hover:bg-brand-accent text-white font-semibold py-3.5 rounded-xl uppercase tracking-widest text-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_5px_15px_rgba(30,41,59,0.4)]"
          >
            Registrarse como Pro
          </button>
        </form>
      </Card>
    </div>
  );
};

// ─── Componente raíz ──────────────────────────────────────────────────────────

const VIEWS = {
  LOGIN: "login",
  ROLE_SELECTION: "role_selection",
  CLIENT_REGISTER: "client_register",
  PRO_REGISTER: "pro_register",
};

const AuthHome = () => {
  const [view, setView] = useState(VIEWS.LOGIN);

  return (
    <div className="min-h-screen bg-brand-bg-light flex justify-center items-center px-5 py-10 font-sans">
      {view === VIEWS.LOGIN && (
        <LoginView onGoToRegister={() => setView(VIEWS.ROLE_SELECTION)} />
      )}
      {view === VIEWS.ROLE_SELECTION && (
        <RoleSelectionView
          onBack={() => setView(VIEWS.LOGIN)}
          onSelectClient={() => setView(VIEWS.CLIENT_REGISTER)}
          onSelectPro={() => setView(VIEWS.PRO_REGISTER)}
        />
      )}
      {view === VIEWS.CLIENT_REGISTER && (
        <ClientRegisterView onBack={() => setView(VIEWS.ROLE_SELECTION)} />
      )}
      {view === VIEWS.PRO_REGISTER && (
        <ProRegisterView onBack={() => setView(VIEWS.ROLE_SELECTION)} />
      )}
    </div>
  );
};

export default AuthHome;
