<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;
use Database\Factories\UserFactory;
use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Attributes\Fillable;
use Illuminate\Database\Eloquent\Attributes\Hidden;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Illuminate\Support\Str;

#[Fillable(['name', 'email', 'phone', 'role', 'password'])]
#[Hidden(['password', 'remember_token'])]
class User extends Authenticatable
{
    /** @use HasFactory<UserFactory> */
    use HasFactory, Notifiable;

    public const ROLE_ADMIN = 'admin';

    public const ROLE_STAFF = 'staff';

    public const ROLE_CUSTOMER = 'customer';

    public const PERMISSION_ACCESS_ADMIN_PANEL = 'access_admin_panel';

    public const PERMISSION_MANAGE_PRODUCTS = 'manage_products';

    public const PERMISSION_MANAGE_ORDERS = 'manage_orders';

    public const PERMISSION_VIEW_REPORTS = 'view_reports';

    public const PERMISSION_MANAGE_USERS = 'manage_users';

    private const ROLE_PERMISSIONS = [
        self::ROLE_ADMIN => [
            self::PERMISSION_ACCESS_ADMIN_PANEL,
            self::PERMISSION_MANAGE_PRODUCTS,
            self::PERMISSION_MANAGE_ORDERS,
            self::PERMISSION_VIEW_REPORTS,
            self::PERMISSION_MANAGE_USERS,
        ],
        self::ROLE_STAFF => [
            self::PERMISSION_ACCESS_ADMIN_PANEL,
            self::PERMISSION_MANAGE_ORDERS,
            self::PERMISSION_VIEW_REPORTS,
        ],
        self::ROLE_CUSTOMER => [],
    ];

    private const ROLE_DESCRIPTIONS = [
        self::ROLE_ADMIN => 'Full access to products, orders, reports, and user roles.',
        self::ROLE_STAFF => 'Can manage customer orders and review operational reports.',
        self::ROLE_CUSTOMER => 'Can browse products, place orders, and track purchases.',
    ];

    private const PERMISSION_LABELS = [
        self::PERMISSION_ACCESS_ADMIN_PANEL => 'Access admin panel',
        self::PERMISSION_MANAGE_PRODUCTS => 'Manage products and image uploads',
        self::PERMISSION_MANAGE_ORDERS => 'Manage orders and fulfillment',
        self::PERMISSION_VIEW_REPORTS => 'View analytics and export reports',
        self::PERMISSION_MANAGE_USERS => 'Manage user roles and permissions',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function addresses(): HasMany
    {
        return $this->hasMany(Address::class);
    }

    public function cart(): HasOne
    {
        return $this->hasOne(Cart::class)->whereNull('checked_out_at')->latestOfMany();
    }

    public function orders(): HasMany
    {
        return $this->hasMany(Order::class);
    }

    public function statusChanges(): HasMany
    {
        return $this->hasMany(OrderStatusHistory::class, 'changed_by');
    }

    public function isAdmin(): bool
    {
        return $this->role === self::ROLE_ADMIN;
    }

    public function canAccessAdminPanel(): bool
    {
        return $this->hasPermission(self::PERMISSION_ACCESS_ADMIN_PANEL);
    }

    public function hasPermission(string $permission): bool
    {
        return in_array($permission, $this->permissions(), true);
    }

    /**
     * @return array<int, string>
     */
    public function permissions(): array
    {
        return self::ROLE_PERMISSIONS[$this->role] ?? [];
    }

    public function roleLabel(): string
    {
        return Str::headline($this->role);
    }

    /**
     * @return array<int, string>
     */
    public static function roles(): array
    {
        return array_keys(self::ROLE_PERMISSIONS);
    }

    /**
     * @return array<string, string>
     */
    public static function permissionLabels(): array
    {
        return self::PERMISSION_LABELS;
    }

    /**
     * @return array<int, array{value: string, label: string, description: string, permissions: array<int, string>}>
     */
    public static function roleOptions(): array
    {
        return collect(self::roles())
            ->map(fn (string $role) => [
                'value' => $role,
                'label' => Str::headline($role),
                'description' => self::ROLE_DESCRIPTIONS[$role],
                'permissions' => array_map(
                    fn (string $permission) => self::PERMISSION_LABELS[$permission] ?? Str::headline($permission),
                    self::ROLE_PERMISSIONS[$role],
                ),
            ])
            ->values()
            ->all();
    }

    public function scopeCustomers(Builder $query): void
    {
        $query->where('role', self::ROLE_CUSTOMER);
    }
}
