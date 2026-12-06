import * as THREE from "three";
import { useRef, useMemo, useState, useEffect } from "react";
import {
  siAngular,
  siAxios,
  siCplusplus,
  siDjango,
  siDocker,
  siExpress,
  siFramer,
  siGsap,
  siGithubactions,
  siGooglegemini,
  siHuggingface,
  siJavascript,
  siLangchain,
  siMongodb,
  siMysql,
  siNodedotjs,
  siPython,
  siReact,
  siRocksdb,
  siSpringboot,
  siStreamlit,
  siTailwindcss,
  siThreedotjs,
  siTypescript,
  siVite,
} from "simple-icons";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment } from "@react-three/drei";
import { EffectComposer, N8AO } from "@react-three/postprocessing";
import {
  BallCollider,
  Physics,
  RigidBody,
  CylinderCollider,
  RapierRigidBody,
} from "@react-three/rapier";

type StackLogo = {
  name: string;
  icon?: typeof siReact;
  mark?: string;
};

const stackLogos: StackLogo[] = [
  { name: "React", icon: siReact },
  { name: "TypeScript", icon: siTypescript },
  { name: "JavaScript", icon: siJavascript },
  { name: "Vite", icon: siVite },
  { name: "GSAP", icon: siGsap },
  { name: "Three.js", icon: siThreedotjs },
  { name: "Zustand", mark: "Z" },
  { name: "Axios", icon: siAxios },
  { name: "Tailwind CSS", icon: siTailwindcss },
  { name: "Framer Motion", icon: siFramer },
  { name: "Node.js", icon: siNodedotjs },
  { name: "Express", icon: siExpress },
  { name: "MongoDB", icon: siMongodb },
  { name: "MySQL", icon: siMysql },
  { name: "Python", icon: siPython },
  { name: "Django", icon: siDjango },
  { name: "Angular", icon: siAngular },
  { name: "LangChain", icon: siLangchain },
  { name: "Java", mark: "JAVA" },
  { name: "Spring Boot", icon: siSpringboot },
  { name: "C++", icon: siCplusplus },
  { name: "gRPC", mark: "gRPC" },
  { name: "Protocol Buffers", mark: "PB" },
  { name: "RocksDB", icon: siRocksdb },
  { name: "Docker", icon: siDocker },
  { name: "Streamlit", icon: siStreamlit },
  { name: "OpenAI CLIP", mark: "CLIP" },
  { name: "Hugging Face", icon: siHuggingface },
  { name: "Google Gemini", icon: siGooglegemini },
  { name: "Pinecone", mark: "PINE" },
  { name: "Multer", mark: "MU" },
  { name: "GitHub Actions", icon: siGithubactions },
];

const textureLoader = new THREE.TextureLoader();
const textures = stackLogos.map(({ icon, mark }) => {
  const svg = icon
    ? `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 24 24"><path fill="#${icon.hex}" d="${icon.path}"/></svg>`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><text x="128" y="145" text-anchor="middle" dominant-baseline="middle" fill="#e9e2f2" font-family="Arial, sans-serif" font-size="${mark && mark.length > 3 ? 42 : 72}" font-weight="700">${mark}</text></svg>`;

  return textureLoader.load(
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  );
});

const sphereGeometry = new THREE.SphereGeometry(1, 28, 28);

const spheres = stackLogos.map(() => ({
  scale: [0.7, 1, 0.8, 1, 1][Math.floor(Math.random() * 5)],
}));

type SphereProps = {
  vec?: THREE.Vector3;
  scale: number;
  r?: typeof THREE.MathUtils.randFloatSpread;
  sphereMaterial: THREE.MeshPhysicalMaterial;
  logoMaterial: THREE.SpriteMaterial;
  isActive: boolean;
};

function SphereGeo({
  vec = new THREE.Vector3(),
  scale,
  r = THREE.MathUtils.randFloatSpread,
  sphereMaterial,
  logoMaterial,
  isActive,
}: SphereProps) {
  const api = useRef<RapierRigidBody | null>(null);
  const logoRef = useRef<THREE.Sprite>(null);
  const logoPosition = useRef(new THREE.Vector3());
  const cameraDirection = useRef(new THREE.Vector3());

  useFrame(({ camera }, delta) => {
    const bodyPosition = api.current?.translation();
    if (bodyPosition && logoRef.current) {
      logoPosition.current.set(bodyPosition.x, bodyPosition.y, bodyPosition.z);
      cameraDirection.current
        .copy(camera.position)
        .sub(logoPosition.current)
        .normalize();
      logoRef.current.position
        .copy(logoPosition.current)
        .addScaledVector(cameraDirection.current, scale * 1.04);
    }

    if (isActive && api.current) {
      delta = Math.min(0.1, delta);
      const impulse = vec
        .copy(api.current.translation())
        .normalize()
        .multiply(
          new THREE.Vector3(
            -50 * delta * scale,
            -150 * delta * scale,
            -50 * delta * scale
          )
        );

      api.current.applyImpulse(impulse, true);
    }
  });

  return (
    <>
    <RigidBody
      linearDamping={0.75}
      angularDamping={0.15}
      friction={0.2}
      position={[r(20), r(10), r(20) - 10]}
      ref={api}
      colliders={false}
    >
      <BallCollider args={[scale]} />
      <CylinderCollider
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, 0, 1.2 * scale]}
        args={[0.15 * scale, 0.275 * scale]}
      />
      <mesh
        castShadow
        receiveShadow
        scale={scale}
        geometry={sphereGeometry}
        material={sphereMaterial}
        rotation={[0.3, 1, 1]}
      />
    </RigidBody>
    <sprite
      ref={logoRef}
      material={logoMaterial}
      scale={[scale * 1.05, scale * 1.05, 1]}
    />
    </>
  );
}

type PointerProps = {
  vec?: THREE.Vector3;
  isActive: boolean;
};

function Pointer({ vec = new THREE.Vector3(), isActive }: PointerProps) {
  const ref = useRef<RapierRigidBody>(null);

  useFrame(({ pointer, viewport }) => {
    if (!isActive) return;
    const targetVec = vec.lerp(
      new THREE.Vector3(
        (pointer.x * viewport.width) / 2,
        (pointer.y * viewport.height) / 2,
        0
      ),
      0.2
    );
    ref.current?.setNextKinematicTranslation(targetVec);
  });

  return (
    <RigidBody
      position={[100, 100, 100]}
      type="kinematicPosition"
      colliders={false}
      ref={ref}
    >
      <BallCollider args={[2]} />
    </RigidBody>
  );
}

const TechStack = () => {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY || document.documentElement.scrollTop;
      const threshold = document
        .getElementById("work")!
        .getBoundingClientRect().top;
      setIsActive(scrollY > threshold);
    };
    document.querySelectorAll(".header a").forEach((elem) => {
      const element = elem as HTMLAnchorElement;
      element.addEventListener("click", () => {
        const interval = setInterval(() => {
          handleScroll();
        }, 10);
        setTimeout(() => {
          clearInterval(interval);
        }, 1000);
      });
    });
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  const sphereMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: "#282331",
        metalness: 0.45,
        roughness: 0.3,
        clearcoat: 0.8,
      }),
    []
  );
  const logoMaterials = useMemo(
    () =>
      textures.map(
        (texture) =>
          new THREE.SpriteMaterial({
            map: texture,
            transparent: true,
            depthWrite: false,
          })
      ),
    []
  );

  return (
    <div className="techstack">
      <h2> My Techstack</h2>

      <Canvas
        shadows
        gl={{ alpha: true, stencil: false, depth: false, antialias: false }}
        camera={{ position: [0, 0, 20], fov: 32.5, near: 1, far: 100 }}
        onCreated={(state) => (state.gl.toneMappingExposure = 1.5)}
        className="tech-canvas"
      >
        <ambientLight intensity={1} />
        <spotLight
          position={[20, 20, 25]}
          penumbra={1}
          angle={0.2}
          color="white"
          castShadow
          shadow-mapSize={[512, 512]}
        />
        <directionalLight position={[0, 5, -4]} intensity={2} />
        <Physics gravity={[0, 0, 0]}>
          <Pointer isActive={isActive} />
          {spheres.map((props, i) => (
            <SphereGeo
              key={i}
              {...props}
              sphereMaterial={sphereMaterial}
              logoMaterial={logoMaterials[i]}
              isActive={isActive}
            />
          ))}
        </Physics>
        <Environment
          files="/models/char_enviorment.hdr"
          environmentIntensity={0.5}
          environmentRotation={[0, 4, 2]}
        />
        <EffectComposer enableNormalPass={false}>
          <N8AO color="#0f002c" aoRadius={2} intensity={1.15} />
        </EffectComposer>
      </Canvas>
    </div>
  );
};

export default TechStack;
