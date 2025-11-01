'use client';

import { CareerProfile } from '@/lib/quiz-data';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, AlertCircle, BookOpen, Briefcase } from 'lucide-react';

interface ResultCardProps {
  profile: CareerProfile;
  rank: number;
  isPremium?: boolean;
}

export function ResultCard({ profile, rank, isPremium = false }: ResultCardProps) {
  const getRankBadge = (rank: number) => {
    switch (rank) {
      case 1:
        return <Badge className="bg-yellow-500 hover:bg-yellow-600">🏆 Principal</Badge>;
      case 2:
        return <Badge variant="secondary">🥈 2ª Opção</Badge>;
      case 3:
        return <Badge variant="secondary">🥉 3ª Opção</Badge>;
      default:
        return <Badge variant="outline">{rank}ª Opção</Badge>;
    }
  };

  return (
    <Card className="w-full">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between">
          <CardTitle className="text-xl font-bold text-gray-900">
            {profile.title}
          </CardTitle>
          <div className="flex items-center space-x-2">
            {getRankBadge(rank)}
            <Badge variant="outline" className="font-semibold">
              {profile.matchPercentage}% compatível
            </Badge>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <p className="text-gray-700 leading-relaxed">
          {profile.description}
        </p>

        {isPremium && (
          <>
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <h4 className="font-semibold text-gray-900">Seus Pontos Fortes</h4>
              </div>
              <ul className="space-y-2 ml-7">
                {profile.strengths.map((strength, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    {strength}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <AlertCircle className="w-5 h-5 text-amber-600" />
                <h4 className="font-semibold text-gray-900">Desafios a Considerar</h4>
              </div>
              <ul className="space-y-2 ml-7">
                {profile.challenges.map((challenge, index) => (
                  <li key={index} className="text-sm text-gray-700 flex items-start">
                    <span className="w-1.5 h-1.5 bg-amber-500 rounded-full mt-2 mr-3 flex-shrink-0" />
                    {challenge}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                  <h4 className="font-semibold text-gray-900">Carreiras Ideais</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.careers.slice(0, 8).map((career, index) => (
                    <Badge key={index} variant="secondary" className="text-xs">
                      {career}
                    </Badge>
                  ))}
                  {profile.careers.length > 8 && (
                    <Badge variant="outline" className="text-xs">
                      +{profile.careers.length - 8} mais
                    </Badge>
                  )}
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <BookOpen className="w-5 h-5 text-purple-600" />
                  <h4 className="font-semibold text-gray-900">Cursos Recomendados</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {profile.courses.slice(0, 6).map((course, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {course}
                    </Badge>
                  ))}
                  {profile.courses.length > 6 && (
                    <Badge variant="outline" className="text-xs">
                      +{profile.courses.length - 6} mais
                    </Badge>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </CardContent>
    </Card>
  );
}