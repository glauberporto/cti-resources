
import React from 'react';
import { README_ICON } from '../constants';
import { LEAK_CHECK_SITES } from '../constants';

const Readme: React.FC = () => {
  return (
    <div className="mt-4 border border-gray-700 rounded-md">
      <div className="bg-[#161b22] px-4 py-2 border-b border-gray-700 flex items-center text-sm font-semibold">
        {README_ICON}
        README.md
      </div>
      <article className="prose prose-invert max-w-none p-6 text-gray-300">
        <h1 className="text-white border-b border-gray-700 pb-2">Repositório de Cyber Threat Intelligence (CTI)</h1>
        <p>
          Bem-vindo a este repositório dedicado a recursos de Inteligência de Ameaças Cibernéticas (CTI). O objetivo aqui é centralizar informações, ferramentas e links úteis para profissionais e entusiastas da área de segurança da informação.
        </p>
        
        <h2 className="text-white border-b border-gray-700 pb-2 mt-8">O que é CTI?</h2>
        <p>
          <strong>Cyber Threat Intelligence (CTI)</strong> é o processo de coletar, analisar e disseminar informações sobre ameaças cibernéticas para ajudar as organizações a tomar decisões de segurança mais informadas e proativas. Envolve a compreensão de quem são os adversários, quais são suas motivações, suas capacidades e a infraestrutura que utilizam.
        </p>
        
        <h2 className="text-white border-b border-gray-700 pb-2 mt-8">Ferramentas para Verificação de Vazamentos de Informações</h2>
        <p>
          Uma parte crucial da CTI é monitorar e identificar se as informações da sua organização ou credenciais de seus usuários foram expostas em vazamentos de dados. Abaixo está uma lista de sites que podem ser usados para verificar a exposição de dados:
        </p>
        
        <ul className="space-y-2 list-disc list-inside">
          {LEAK_CHECK_SITES.map((site) => (
            <li key={site.name}>
              <strong>{site.name}:</strong>{' '}
              <a
                href={site.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:underline break-all"
              >
                {site.url}
              </a>
            </li>
          ))}
        </ul>
        
        <div className="mt-8 p-4 border-l-4 border-yellow-500 bg-yellow-900/20 rounded">
          <p className="font-bold text-yellow-300">Aviso Importante</p>
          <p className="text-yellow-200">
            Tenha cuidado ao usar essas ferramentas. Algumas podem exigir registro ou ter modelos de assinatura. Sempre verifique a legitimidade e a política de privacidade de qualquer serviço antes de inserir informações sensíveis.
          </p>
        </div>
      </article>
    </div>
  );
};

export default Readme;
