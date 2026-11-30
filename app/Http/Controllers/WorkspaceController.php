<?php

namespace App\Http\Controllers;

use App\Enums\OrganizationRole;
use App\Models\Location;
use App\Models\Organization;
use Illuminate\Http\Request;

abstract class WorkspaceController extends Controller
{
    protected function currentOrganization(Request $request): Organization
    {
        return $request->user()
            ->organizations()
            ->orderBy('organizations.id')
            ->firstOrFail();
    }

    /**
     * @param  list<OrganizationRole>  $allowedRoles
     */
    protected function authorizeWorkspaceRole(
        Request $request,
        Organization $organization,
        array $allowedRoles,
    ): void {
        $membership = $organization->users()
            ->whereKey($request->user()->id)
            ->firstOrFail();

        $role = OrganizationRole::tryFrom($membership->pivot->role);

        abort_unless($role && in_array($role, $allowedRoles, true), 403);
    }

    protected function locationInOrganization(Organization $organization, int $locationId): Location
    {
        return Location::query()
            ->forOrganization($organization->id)
            ->findOrFail($locationId);
    }
}
