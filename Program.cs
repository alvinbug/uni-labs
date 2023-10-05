using System;

namespace MyApp
{
    internal class Program
    {
        static void Main(string[] args)
        {
            int opciones;

            do
            {
                Console.WriteLine("\n\nMenu");
                Console.WriteLine("1.Programa de parametros opcionales (Area de un triangulo)");
                Console.WriteLine("2.Programa de numeros indifenidos(sumar numeros)");
                Console.WriteLine("3.Salir");
                Console.WriteLine("Selecione un a opcion (1-3)");

                if (int.TryParse(Console.ReadLine(), out opciones))
                {
                    switch (opciones)
                    {
                        case 1:

                            double baseTriangulo = 0.0;
                            double altura = 0.0;

                            Console.WriteLine("Area de un triangulo");
                            Console.WriteLine("Ingrese la base del triangulo en cm");
                            baseTriangulo=Convert.ToDouble(Console.ReadLine());
                            Console.WriteLine("Ingrese la altura del triangulo en cm");
                            altura=Convert.ToDouble(Console.ReadLine());

                            Console.WriteLine("El resultado del calculo con parametros es ");
                            Console.WriteLine(CalcularArea(baseTriangulo,altura) + "cm" );

                            Console.WriteLine("El resultado del calculo sin parametros es ");
                            Console.WriteLine(CalcularArea()+"cm");


                            break;
                        case 2:

                            Console.WriteLine("Sumar numeros");
                            Console.WriteLine("Resultado de sumar 1 + 2 + 3 + 4");
                            Console.WriteLine(SumarNumeros(1,2,3,4));
                            break;
                        
                        case 3:


                        
                            break;
                        default:
                            Console.WriteLine("Opcion no valida. Porfavor, selecione una opcion del 1 - 4");
                            break;
                    }

                    }
                    else
                    {
                        Console.WriteLine("\nEntrada no valida. Debe ingresar un numero 1 - 3");
                    }
                    
                
            } while (opciones !=3);

        }//fin del main

        static double CalcularArea (double ancho=1.0, double altura=1.0){

            double area = (ancho*altura)/2.0;

            return area;
        }//Calcular area

        static int SumarNumeros(params int[] numeros){

            int suma =0;

            foreach (int numero in numeros)
            {
                suma += numero;
            }

            return suma;
        }
    }
}

