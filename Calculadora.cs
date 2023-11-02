using System;

namespace CalculadoraAritmetica //EQUIPO #4 ALVIN ROSALES - U20230560, STEVEN MOLINA - U202231258
                                //ANA MEJIA - U20230815, JORGE LARA - U20230258.
{
    internal class Program
    {
        static void Main(string[] args)
        {
            int opcion;

            do
            {
                Console.WriteLine("-------------------------------------------");
                Console.WriteLine("Calculadora Cientifica");
                Console.WriteLine("Seleccione la  opcion que desea realizar (1-5):");
                Console.WriteLine("1. Suma");
                Console.WriteLine("2. Resta");
                Console.WriteLine("3. Multiplicación");
                Console.WriteLine("4. División");
                Console.WriteLine("5. Salir");
                Console.WriteLine("--------------------------------------------");

                if (int.TryParse(Console.ReadLine(), out opcion))
                {
        
                }
            } while (opcion != 5);












        }
    }
}