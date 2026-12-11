import { CheckCircle2, FlaskConical, Info } from 'lucide-react';

export function MethodologySection() {
  return (
    <section
      id="fontes"
      className="scroll-mt-24 border-t border-[#E2E7E3] bg-white py-14 dark:border-[#24332A] dark:bg-[#111A15]"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-semibold text-[#16211B] dark:text-[#ECF1ED] sm:text-3xl text-balance">
              Compromisso com ciência, clareza e preparo real
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#38463F] dark:text-[#BDCCC3] dark:tracking-[0.005em]">
              No Delícia, cada alimento é apresentado com a forma de preparo considerada na tabela nutricional, pois cozinhar, assar, descascar ou fritar altera umidade, calorias e biodisponibilidade de nutrientes.
            </p>
          </div>

          <div className="space-y-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-[#E2E7E3] bg-[#F7F8F6] p-4 dark:border-[#24332A] dark:bg-[#151F1A]">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E6B45] dark:text-[#4ADE80]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Evidência sólida</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#526058] dark:text-[#A8B7AE]">
                  Consenso nutricional e ensaios clínicos consistentes ou alegações funcionais reconhecidas.
                </p>
              </div>

              <div className="rounded-xl border border-[#E2E7E3] bg-[#F7F8F6] p-4 dark:border-[#24332A] dark:bg-[#151F1A]">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0369A1] dark:text-[#38BDF8]">
                  <Info className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Evidência moderada</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#526058] dark:text-[#A8B7AE]">
                  Estudos observacionais ou clínicos com resultados favoráveis dependentes do padrão alimentar global.
                </p>
              </div>

              <div className="rounded-xl border border-[#E2E7E3] bg-[#F7F8F6] p-4 dark:border-[#24332A] dark:bg-[#151F1A]">
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#B45309] dark:text-[#FBBF24]">
                  <FlaskConical className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Em estudo</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#526058] dark:text-[#A8B7AE]">
                  Achados iniciais ou mecanismos promissores que ainda exigem mais pesquisas em humanos.
                </p>
              </div>
            </div>

            <div className="rounded-xl border border-[#E2E7E3] bg-[#F7F8F6] p-5 text-sm leading-relaxed text-[#38463F] dark:border-[#24332A] dark:bg-[#151F1A] dark:text-[#BDCCC3]">
              <p>
                <strong className="font-semibold text-[#16211B] dark:text-[#ECF1ED]">Fontes principais: </strong>
                Tabela Brasileira de Composição de Alimentos (TACO — UNICAMP), Tabela Brasileira de Composição de Alimentos (TBCA — USP), USDA FoodData Central, Guia Alimentar para a População Brasileira (Ministério da Saúde) e diretrizes de sociedades científicas (SBC, SBD, OMS).
              </p>
              <p className="mt-3 text-xs text-[#526058] dark:text-[#A8B7AE]">
                Aviso educativo: O Delícia oferece educação alimentar geral e não substitui consultas, diagnósticos ou planos alimentares individualizados com nutricionista ou médico.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
