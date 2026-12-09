#include <iostream>
#include <cmath>
#include <iomanip>

/*
using namespace std;

double calcDistance(int x1, int y1, int x2, int y2)
{
    double d = sqrt((x1 - x2) * (x1 - x2) + (y1 - y2) * (y1 - y2));
    return floor(d * 10 + 0.5) / 10.0;
}

int trafficFare(double distance, double unitPrice)
{
    return (int)(distance * unitPrice + 0.5);
}

void fillTable(int N, int x[], int y[], double dTable[101][101])
{
    for (int i = 1; i < N; i++)
        for (int j = i + 1; j <= N; j++)
        {
            if (j == i + 1) dTable[i][j] = calcDistance(x[i], y[i], x[j], y[j]);
            else dTable[i][j] = dTable[i][j - 1] + calcDistance(x[j - 1], y[j - 1], x[j], y[j]);
        }
}

void printReport(int N, double dTable[101][101], double unitPrice, bool isFare)
{
    cout << "  ";
    for (int j = 2; j <= N; j++) cout << setw(8) << j;
    cout << endl;

    cout << "==";
    for (int i = 2; i <= N; i++) cout << " =======";
    cout << endl;

    for (int x = 1; x < N; x++)
    {
        cout << setw(2) << x;

        for (int y = 2; y <= N; y++)
        {
            if (y > x)
            {
                if (!isFare) cout << setw(8) << fixed << setprecision(1) << dTable[x][y];
                else cout << setw(8) << trafficFare(dTable[x][y], unitPrice);
            }
            else cout << "        ";
        }
        cout << endl;
    }
}

int main()
{
    int N;
    int x[101], y[101];
    double unitPrice;
    bool isFirst = true;

    while (cin >> N)
    {
        if (!isFirst) 
        {
            cout << endl;
            cout << "**********" << endl;
        }

        for (int i = 1; i <= N; i++) cin >> x[i] >> y[i];
        cin >> unitPrice;

        double dTable[101][101] = { 0 };
        fillTable(N, x, y, dTable);

        cout << "Distance Table:" << endl;
        printReport(N, dTable, unitPrice, false);

        cout << endl << "Traffic-Fare Table:" << endl;
        printReport(N, dTable, unitPrice, true);

        isFirst = false;
    }
    return 0;
}
*/