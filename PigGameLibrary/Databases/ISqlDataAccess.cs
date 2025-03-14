
namespace PigGameLibrary.Databases
{
    public interface ISqlDataAccess
    {
        List<T> LoadData<T, U>(string sqlStatement,
                               U parameters,
                               string connectionStringName,
                               bool isStoredProcedure = false);
        void SaveData<T, U>(string sqlStatement,
                            U parameters,
                            string connectionStringName,
                            bool isStoredProcedure = false);
    }
}