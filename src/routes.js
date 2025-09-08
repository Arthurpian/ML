import React from "react";
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import Faturamento from './screens/Faturamento/FaturamentoScreen';
import Vendas from './screens/Vendas/VendasScreen';
import Estoque from './screens/Estoque/EstoqueScreen';

import Compras from "./screens/Estoque/ComprasScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 1. Crie um Navegador de Pilha (Stack) SÓ PARA O ESTOQUE
// Este Stack vai gerenciar a tela de Estoque e a de Compras
function EstoqueStack() {
    return (
        <Stack.Navigator>
            {/* A primeira tela da pilha é a de Estoque */}
            <Stack.Screen 
                name="EstoquePrincipal" // Dê um nome único para a rota
                component={Estoque} 
                options={{ title: 'Estoque' }} // Título do cabeçalho
            />
            {/* A segunda tela é a de Compras, que será "empilhada" sobre a primeira */}
            <Stack.Screen 
                name="Compras" 
                component={Compras} 
                options={{ title: 'Registrar Compra' }}
            />
        </Stack.Navigator>
    )
}

// 2. O seu Navegador de Abas principal
export default function Route(){
    return(
        <Tab.Navigator
            screenOptions={{
                headerShown: false // Importante para não duplicar o cabeçalho
            }}
        >
            <Tab.Screen name="Faturamento" component={Faturamento} />
            <Tab.Screen name="Vendas" component={Vendas} />
            {/* Agora, a aba Estoque não aponta para uma TELA, mas para o NAVEGADOR DE PILHA que criamos */}
            <Tab.Screen name="Estoque" component={EstoqueStack} />
        </Tab.Navigator>
    )
}
