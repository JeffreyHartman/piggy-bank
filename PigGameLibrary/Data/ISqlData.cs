using PigGameLibrary.Models;

namespace PigGameLibrary.Data
{
    public interface ISqlData
    {
        List<PigModel> GetPigsByUderId(int userId);
        List<UsersModel> GetUserById(int userId);
    }
}